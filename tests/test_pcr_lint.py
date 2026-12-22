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


if __name__ == "__main__":
    unittest.main()
