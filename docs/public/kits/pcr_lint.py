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
INSTRUCTIONS_KEY_RE = re.compile(r"\binstructions[\"']?\s*[:=]\s*")
STRING_LITERAL_RE = re.compile(
    r"(?P<prefix>[$@]{0,2})(?P<body>\"(?:\\.|[^\"\\\n])*\"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)"
)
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


def value_expression(source: str, start: int) -> str:
    """The expression at `start`, ending at a top-level `,` `;` `}` or line end (strings and brackets stay whole)."""
    depth, quote, i = 0, "", start
    while i < len(source):
        char = source[i]
        if quote:
            if char == "\\":
                i += 1
            elif char == quote:
                quote = ""
        elif char in "\"'`":
            quote = char
        elif char in "([{":
            depth += 1
        elif char in ")]}":
            if depth == 0:
                break
            depth -= 1
        elif depth == 0 and (char in ",;" or (char == "\n" and not source[start:i].rstrip().endswith("+"))):
            break
        i += 1
    return source[start:i]


def interpolations(body: str, opener: str) -> str:
    """The code inside every `opener ... }` of a string literal; nested braces and quoted braces stay inside."""
    code, i = [], body.find(opener)
    while i != -1:
        depth, quote, j = 1, "", i + len(opener)
        while j < len(body) and depth:
            char = body[j]
            if quote:
                if char == "\\":
                    j += 1
                elif char == quote:
                    quote = ""
            elif char in "\"'`":
                quote = char
            else:
                depth += {"{": 1, "}": -1}.get(char, 0)
            j += 1
        code.append(body[i + len(opener) : j - 1])
        i = body.find(opener, j)
    return " ".join(code)


def code_only(expression: str) -> str:
    """Drop string literal text but keep interpolated code: `${...}` and C# $"{...}"."""

    def interpolated(match: re.Match[str]) -> str:
        body = match.group("body")
        if body.startswith("`"):
            return interpolations(body, "${")
        if "$" in match.group("prefix"):
            return interpolations(body, "{")
        # Identifier-like strings are lookup keys, e.g. ctx["request_timestamp"]
        return body[1:-1] if body[1:-1].isidentifier() else ""

    return STRING_LITERAL_RE.sub(interpolated, expression)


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
            if VOLATILE_TOKENS_RE.search(code_only(value_expression(source, match.end()))):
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
