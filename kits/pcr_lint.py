#!/usr/bin/env python3
"""PCR001-PCR006 Static Prompt-Caching Readiness Linter (Python AST + Regex).

Zero-dependency CLI scanner for GPT-5.6, GPT-6, and newer migrations.
Last verified: 2026-11-18 21:21 PST
Usage:
    python pcr_lint.py ./src
    python pcr_lint.py ./src --json

License: MIT
"""

from __future__ import annotations

import argparse
import ast
import copy
import json
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path

SKIP_DIRS = {".git", ".venv", "venv", "node_modules", "__pycache__", "dist", "build"}
TARGET_EXTS = {".py", ".ts", ".js", ".cs"}

VOLATILE_TOKENS_RE = re.compile(
    r"\b(?:datetime\.now|datetime\.utcnow|datetime\.today|date\.today|DateTime\.Now|DateTime\.UtcNow|DateTimeOffset\.(?:Now|UtcNow)"
    r"|Date\.now|time\.time|uuid4|uuidv4|request_timestamp|req_ctx|request_ctx)\b"
    r"|\bnew Date\(\)|\bGuid\.NewGuid\(|\brandomUUID\("
)
INSTRUCTIONS_KEY_RE = re.compile(r"\b[Ii]nstructions[\"']?\s*[:=]\s*")  # also C#'s `Instructions =`
CONTINUATION_RE = re.compile(r"\s*\+")
PLAIN_STRING_RE = re.compile(r"\"(?:\\.|[^\"\\\n])*\"|'(?:\\.|[^'\\\n])*'")
LLM_CALL_SUFFIXES = tuple(
    f"{resource}.{method}" for resource in ("responses", "completions") for method in ("create", "stream", "parse")
)
DYNAMIC_KEY_RE = re.compile(
    r"(user_id|request_id|uuid4|trace_id|engagement_id|engagement_code|matter_id|client_id|cost_center)",
    re.IGNORECASE,
)
GPT56_OR_6_RE = re.compile(r"gpt-(5\.6|6(\.1)?)", re.IGNORECASE)
PTU_56_RE = re.compile(r"gpt-5[.-]6.*ptu|ptu.*gpt-5[.-]6", re.IGNORECASE)


@dataclass
class Finding:
    rule: str
    file: str
    line: int
    message: str


INSTRUCTIONS_MESSAGE = "Live timestamp/UUID in instructions; keep the system prompt static and send volatile values last."


def instruction_values(node: ast.AST) -> list[ast.expr]:
    """Expressions assigned to `instructions` as a call argument, variable/attribute, or dict key."""
    if isinstance(node, ast.Call):
        return [kw.value for kw in node.keywords if kw.arg == "instructions"]
    if isinstance(node, (ast.Assign, ast.AnnAssign)) and node.value is not None:
        targets = node.targets if isinstance(node, ast.Assign) else [node.target]
        if any(getattr(t, "id", getattr(t, "attr", None)) == "instructions" for t in targets):
            return [node.value]
    if isinstance(node, ast.Dict):
        return [v for k, v in zip(node.keys, node.values) if isinstance(k, ast.Constant) and k.value == "instructions"]
    return []


def has_volatile_code(value: ast.AST) -> bool:
    """True when the expression evaluates something volatile; prose inside string literals doesn't count."""
    code = copy.deepcopy(value)
    for node in ast.walk(code):
        # Identifier-like strings are kept: they are lookup keys, e.g. ctx.get("request_timestamp")
        if isinstance(node, ast.Constant) and isinstance(node.value, str) and not node.value.isidentifier():
            node.value = ""
    return bool(VOLATILE_TOKENS_RE.search(ast.unparse(code)))


def scan_python_ast(path: Path, source: str) -> list[Finding]:
    findings: list[Finding] = []
    rel = path.as_posix()
    try:
        tree = ast.parse(source, filename=str(path))
    except (SyntaxError, ValueError) as error:
        line = getattr(error, "lineno", None) or 1
        return [Finding("PCR000", rel, line, "Python file could not be parsed, so AST rules did not run on it.")]

    for node in ast.walk(tree):
        # PCR002: Volatile values in an `instructions` system prompt
        for value in instruction_values(node):
            if hasattr(ast, "unparse") and has_volatile_code(value):
                findings.append(Finding("PCR002", rel, value.lineno, INSTRUCTIONS_MESSAGE))

        if not isinstance(node, ast.Call):
            continue

        func_src = ast.unparse(node.func) if hasattr(ast, "unparse") else ""
        call_src = ast.unparse(node) if hasattr(ast, "unparse") else ""
        kw_names = {kw.arg: kw.value for kw in node.keywords if kw.arg}

        # PCR001: Missing or per-user/request prompt_cache_key (responses.stream(response_id=...) only resumes output)
        if func_src.endswith(LLM_CALL_SUFFIXES) and "response_id" not in kw_names:
            if "prompt_cache_key" not in kw_names:
                findings.append(
                    Finding(
                        "PCR001",
                        rel,
                        node.lineno,
                        "LLM call omits prompt_cache_key (readiness gate C6: set a stable, sharded key).",
                    )
                )
            else:
                key_expr = ast.unparse(kw_names["prompt_cache_key"]) if hasattr(ast, "unparse") else ""
                if DYNAMIC_KEY_RE.search(key_expr):
                    findings.append(
                        Finding(
                            "PCR001",
                            rel,
                            node.lineno,
                            f"prompt_cache_key interpolates high-cardinality identifier ({key_expr}); shard by hash(thread_id) % N instead.",
                        )
                    )

            # PCR005: Deprecated prompt_cache_retention on GPT-5.6+
            if "prompt_cache_retention" in kw_names and GPT56_OR_6_RE.search(call_src):
                findings.append(
                    Finding(
                        "PCR005",
                        rel,
                        node.lineno,
                        "prompt_cache_retention is deprecated on GPT-5.6+; use prompt_cache_options={'ttl': '30m'|'12h'}.",
                    )
                )

        # PCR003: json.dumps on schema / card / tool / context objects without sort_keys=True
        if func_src == "json.dumps" and node.args:
            arg0 = ast.unparse(node.args[0]) if hasattr(ast, "unparse") else ""
            if re.search(r"(tool|schema|card|context|ctx|rubric|taxonomy)", arg0, re.IGNORECASE):
                sort_kw = kw_names.get("sort_keys")
                is_sorted = isinstance(sort_kw, ast.Constant) and sort_kw.value is True
                if not is_sorted:
                    findings.append(
                        Finding(
                            "PCR003",
                            rel,
                            node.lineno,
                            f"json.dumps({arg0}) lacks sort_keys=True; key-order drift breaks Pos 1-4 prefix caching.",
                        )
                    )

    return findings


def scan_literal(source: str, start: int, opener: str, verbatim: bool = False) -> tuple[str, int]:
    """The code inside the literal that opens at `start`, and the index after it. `opener` begins an interpolation."""
    quote = '"""' if source.startswith('"""', start) else source[start]
    holes, text, i = [], "", start + len(quote)
    while i < len(source):
        if verbatim and source.startswith('""', i):  # escaped quote in C# @"..."
            i += 2
        elif source.startswith(quote, i):
            break
        elif source[i] == "\\" and not verbatim and quote != '"""':
            text += source[i : i + 2]
            i += 2
        elif opener == "{" and source.startswith("{{", i):  # escaped brace in C# $"..."
            i += 2
        elif opener and source.startswith(opener, i):
            hole, i = scan_code(source, i + len(opener))
            holes.append(hole)
            i += 1  # closing brace
        else:
            text += source[i]
            i += 1
    if not opener and text.isidentifier():  # a lookup key, e.g. ctx["request_timestamp"]
        holes.append(text)
    return f" {' '.join(holes)} ", i + len(quote)


def scan_code(source: str, i: int, top_level: bool = False) -> tuple[str, int]:
    """Code from `i` with comments and string literal text removed, following nested strings and interpolations.

    Stops at an unmatched closing bracket and, at the top level, at `,` `;` or a line end not continued by `+`.
    """
    code, depth = "", 0
    while i < len(source):
        char = source[i]
        if char in "\"'`":
            head = source[max(0, i - 4) : i]
            prefix = head[len(head.rstrip("$@")) :]  # C#'s $, $@, @$ or $$
            # A quote with no partner on its line isn't a string (e.g. it sits in a regex), so keep it as code
            if char == "`" or "@" in prefix or PLAIN_STRING_RE.match(source, i):
                opener = "${" if char == "`" else "{" * prefix.count("$")
                literal, i = scan_literal(source, i, opener, verbatim="@" in prefix)
                code += literal
            else:
                code += char
                i += 1
        elif source.startswith("//", i):
            end = source.find("\n", i)
            i = len(source) if end < 0 else end
        elif source.startswith("/*", i):
            end = source.find("*/", i + 2)
            i = len(source) if end < 0 else end + 2
        elif depth == 0 and char in ")]}":
            break
        elif depth == 0 and top_level and (
            char in ",;"
            or (char == "\n" and not code.rstrip().endswith("+") and not CONTINUATION_RE.match(source, i))
        ):
            break
        else:
            depth += (char in "([{") - (char in ")]}")
            code += char
            i += 1
    return code, i


def scan_text_patterns(path: Path, source: str) -> list[Finding]:
    findings: list[Finding] = []
    rel = path.as_posix()
    lines = source.splitlines()

    for idx, line in enumerate(lines, start=1):
        # PCR002: Volatile timestamp/UUID injected inside system/developer message definition
        if re.search(r'role["\']?\s*[:=]\s*["\'](system|developer)["\']', line) or "sys_prompt" in line or "sys_text" in line:
            window = "\n".join(lines[max(0, idx - 3) : min(len(lines), idx + 4)])
            if VOLATILE_TOKENS_RE.search(window):
                findings.append(
                    Finding(
                        "PCR002",
                        rel,
                        idx,
                        "Live timestamp/UUID detected near system/developer prompt; keep Pos 1-3 100% static.",
                    )
                )

        # PCR004: RAG chunks placed ahead of static instructions in same template
        if re.search(r"(rag_chunks|search_results).*?(static_policy|system_prompt|domain_methodology)", line):
            findings.append(
                Finding(
                    "PCR004",
                    rel,
                    idx,
                    "Dynamic RAG/search content appears ahead of static instructions; move volatile grounding to Pos 6.",
                )
            )

        # PCR005: Explicit breakpoints sent to GPT-5.6 PTU-M deployment
        if "prompt_cache_breakpoint" in line and PTU_56_RE.search(source):
            findings.append(
                Finding(
                    "PCR005",
                    rel,
                    idx,
                    "prompt_cache_breakpoint detected alongside GPT-5.6 PTU identifier (breakpoints unsupported on 5.6 PTU-M).",
                )
            )

    # PCR002: Volatile values in an `instructions` prompt outside Python (Python is checked via the AST)
    if path.suffix.lower() != ".py":
        for match in INSTRUCTIONS_KEY_RE.finditer(source):
            if VOLATILE_TOKENS_RE.search(scan_code(source, match.end(), top_level=True)[0]):
                line_no = source.count("\n", 0, match.start()) + 1
                findings.append(Finding("PCR002", rel, line_no, INSTRUCTIONS_MESSAGE))

    # PCR006: Logs prompt_tokens or usage.input_tokens without reading cached_tokens anywhere in the wrapper module
    has_usage_tokens = "prompt_tokens" in source or bool(re.search(r"\busage\.input_tokens\b", source))
    if has_usage_tokens and "cached_tokens" not in source:
        line_no = next(
            (i for i, l in enumerate(lines, 1) if "prompt_tokens" in l or "input_tokens" in l),
            1,
        )
        findings.append(
            Finding(
                "PCR006",
                rel,
                line_no,
                "Module reads usage token counts without extracting input_tokens_details/prompt_tokens_details.cached_tokens.",
            )
        )

    return findings


def scan_path(target: Path) -> list[Finding]:
    if not target.exists():
        return [Finding("PCR000", target.as_posix(), 1, "Scan target does not exist.")]

    files = [target] if target.is_file() else [
        p for p in target.rglob("*") if p.is_file() and p.suffix.lower() in TARGET_EXTS and not (set(p.parts) & SKIP_DIRS)
    ]
    all_findings: list[Finding] = []
    for f in sorted(files):
        text = f.read_text(encoding="utf-8-sig", errors="ignore")
        if f.suffix.lower() == ".py":
            all_findings.extend(scan_python_ast(f, text))
        all_findings.extend(scan_text_patterns(f, text))
    # Deduplicate by (rule, file, line)
    seen: set[tuple[str, str, int]] = set()
    unique: list[Finding] = []
    for item in all_findings:
        key = (item.rule, item.file, item.line)
        if key not in seen:
            seen.add(key)
            unique.append(item)
    return unique


def main() -> int:
    parser = argparse.ArgumentParser(description="PCR001-PCR006 static prompt-caching readiness linter.")
    parser.add_argument("paths", nargs="+", help="Files or directories to scan")
    parser.add_argument("--json", action="store_true", help="Emit findings as JSON")
    args = parser.parse_args()

    findings: list[Finding] = []
    for raw in args.paths:
        findings.extend(scan_path(Path(raw)))

    if args.json:
        print(json.dumps([asdict(f) for f in findings], indent=2))
    elif findings:
        for f in findings:
            print(f"{f.file}:{f.line}: [{f.rule}] {f.message}")
        print(f"\nFAILED: {len(findings)} prompt-caching readiness issue(s) detected.")
    else:
        print("PASSED: 0 PCR001-PCR006 violations detected.")

    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
