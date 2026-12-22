import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


LINTER = Path(__file__).resolve().parents[1] / "docs" / "public" / "kits" / "pcr_lint.py"


class PcrLintCliTest(unittest.TestCase):
    def run_lint(self, path: Path) -> subprocess.CompletedProcess[str]:
        return subprocess.run(
            [sys.executable, str(LINTER), str(path), "--json"],
            capture_output=True,
            text=True,
            check=False,
        )

    def test_missing_target_does_not_pass(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            missing = Path(directory) / "missing.py"
            result = self.run_lint(missing)

        self.assertEqual(result.returncode, 1, result.stderr)
        findings = json.loads(result.stdout)
        self.assertEqual(len(findings), 1)
        self.assertEqual(findings[0]["rule"], "PCR000")
        self.assertEqual(findings[0]["file"], missing.as_posix())

    def test_python_key_detection_keeps_its_json_contract(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "requests.py"
            source.write_text(
                'client.responses.create(prompt_cache_key="stable-shard")\n'
                'client.responses.create(model="test-model")\n',
                encoding="utf-8",
            )
            result = self.run_lint(source)

        self.assertEqual(result.returncode, 1, result.stderr)
        findings = json.loads(result.stdout)
        self.assertEqual(
            [(finding["rule"], finding["line"], finding["file"]) for finding in findings],
            [("PCR001", 2, source.as_posix())],
        )

    def lint_source(self, name: str, content: str, encoding: str = "utf-8") -> list[tuple[str, int]]:
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / name
            source.write_text(content, encoding=encoding)
            result = self.run_lint(source)

        findings = json.loads(result.stdout)
        self.assertEqual(result.returncode, 1 if findings else 0, result.stderr)
        return sorted((finding["rule"], finding["line"]) for finding in findings)

    def test_unparseable_and_bom_python_files_cannot_pass_silently(self) -> None:
        self.assertEqual(self.lint_source("broken.py", "client.responses.create(\n"), [("PCR000", 1)])
        self.assertEqual(
            self.lint_source("bom.py", 'client.responses.create(model="m")\n', encoding="utf-8-sig"),
            [("PCR001", 1)],
        )

    def test_volatile_instructions_are_flagged_in_python_and_typescript(self) -> None:
        self.assertEqual(
            self.lint_source(
                "agent.py",
                'client.responses.create(prompt_cache_key="k", instructions=f"Today is {date.today()}")\n'
                'instructions = f"Request {uuid.uuid4()}"\n'
                'doc = "instructions: built from datetime.now()"\n',
            ),
            [("PCR002", 1), ("PCR002", 2)],
        )
        self.assertEqual(
            self.lint_source(
                "agent.ts",
                "const request = {\n  instructions: `Policy.\n  Now: ${new Date().toISOString()}`,\n};\n",
            ),
            [("PCR002", 2)],
        )
        self.assertEqual(
            self.lint_source(
                "static.ts",
                'const a = {\n  instructions: "Static policy.",\n  sentAt: Date.now(),\n};\n'
                "const b = { instructions: PROMPT, sentAt: Date.now() };\n",
            ),
            [],
        )
        self.assertEqual(
            self.lint_source("Agent.cs", 'var agent = client.AsAIAgent(\n    instructions: "Time: " +\n        DateTime.UtcNow);\n'),
            [("PCR002", 2)],
        )

    def test_literal_text_in_instructions_is_not_volatile_but_interpolated_code_is(self) -> None:
        self.assertEqual(
            self.lint_source(
                "literal.py",
                'instructions = "Explain datetime.now() and uuid4 to the user."\n'
                "instructions = f\"Session {ctx['request_timestamp']}\"\n"
                "instructions = f\"Session {ctx.get('request_timestamp')}\"\n",
            ),
            [("PCR002", 2), ("PCR002", 3)],
        )
        self.assertEqual(self.lint_source("literal.ts", 'const a = { instructions: "Never print Date.now()." };\n'), [])
        self.assertEqual(
            self.lint_source("key.ts", 'const a = { instructions: ctx["request_timestamp"] };\n'),
            [("PCR002", 1)],
        )
        self.assertEqual(
            self.lint_source("nested.ts", "const a = { instructions: `${format({ zone: 'UTC' }, Date.now())}` };\n"),
            [("PCR002", 1)],
        )
        self.assertEqual(
            self.lint_source("quoted.ts", 'const a = { instructions: `Now ${format("}", Date.now())}` };\n'),
            [("PCR002", 1)],
        )
        self.assertEqual(
            self.lint_source(
                "Agent.cs",
                'var a = new Options { Instructions = $"{string.Format("{0}", DateTime.UtcNow)}" };\n'
                'var b = client.AsAIAgent(instructions: $"""\n    Today is {DateTime.UtcNow}.\n    """);\n'
                'var c = client.AsAIAgent(instructions: "Static"); // log DateTime.UtcNow\n',
            ),
            [("PCR002", 1), ("PCR002", 2)],
        )
        self.assertEqual(
            self.lint_source(
                "edges.ts",
                'const a = { instructions: ctx$["request_timestamp"] };\n'
                "const b = { instructions: s.replace(/'/g, \"\") + Date.now() };\n",
            ),
            [("PCR002", 1), ("PCR002", 2)],
        )
        self.assertEqual(
            self.lint_source(
                "Verbatim.cs",
                'var a = new Options { Instructions = @"C:\\" + DateTime.UtcNow };\n'
                'var b = new Options { Instructions = $@"Say ""hi"" {DateTime.UtcNow}" };\n',
            ),
            [("PCR002", 1), ("PCR002", 2)],
        )
        self.assertEqual(
            self.lint_source("Interp.cs", 'var a = client.AsAIAgent(instructions: $"Now {DateTime.UtcNow}");\n'),
            [("PCR002", 1)],
        )

    def test_stream_and_parse_calls_need_a_cache_key_but_stream_resume_does_not(self) -> None:
        self.assertEqual(
            self.lint_source(
                "calls.py",
                "client.responses.parse(model='m')\n"
                "client.chat.completions.stream(model='m')\n"
                "client.responses.stream(response_id='resp_1')\n",
            ),
            [("PCR001", 1), ("PCR001", 2)],
        )


if __name__ == "__main__":
    unittest.main()
