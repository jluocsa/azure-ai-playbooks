#!/usr/bin/env python3
"""Regression tests for the zero-dependency PCR linter."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "docs" / "public" / "kits"))

import pcr_lint  # noqa: E402


class SarifTests(unittest.TestCase):
    def test_all_rules_and_locations_are_mapped(self) -> None:
        findings = [
            pcr_lint.Finding(rule, "src/a b.py", index, f"{rule} message")
            for index, rule in enumerate(sorted(pcr_lint.RULE_METADATA), start=1)
        ]
        document = pcr_lint.to_sarif(findings)

        self.assertEqual(document["version"], "2.1.0")
        self.assertEqual(document["runs"][0]["tool"]["driver"]["name"], "pcr_lint")
        rules = document["runs"][0]["tool"]["driver"]["rules"]
        self.assertEqual({rule["id"] for rule in rules}, {f"PCR00{n}" for n in range(1, 7)})
        self.assertTrue(all(rule["helpUri"] == pcr_lint.ANTI_PATTERNS_HELP_URI for rule in rules))

        results = document["runs"][0]["results"]
        self.assertEqual(len(results), 6)
        for result, finding in zip(results, findings):
            self.assertEqual(result["ruleId"], finding.rule)
            self.assertEqual(rules[result["ruleIndex"]]["id"], finding.rule)
            self.assertEqual(result["message"]["text"], finding.message)
            location = result["locations"][0]["physicalLocation"]
            self.assertEqual(location["artifactLocation"]["uri"], "src/a%20b.py")
            self.assertEqual(location["region"]["startLine"], finding.line)

    def test_cli_sarif_preserves_findings_exit_code(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "sample.py"
            source.write_text(
                "response = client.responses.create(model='gpt-5.6', input=[])\n",
                encoding="utf-8",
            )
            proc = subprocess.run(
                [sys.executable, str(ROOT / "docs" / "public" / "kits" / "pcr_lint.py"), "sample.py", "--sarif"],
                cwd=tmp,
                text=True,
                capture_output=True,
                check=False,
            )

        self.assertEqual(proc.returncode, 1, proc.stderr)
        document = json.loads(proc.stdout)
        result = document["runs"][0]["results"][0]
        self.assertEqual(result["ruleId"], "PCR001")
        self.assertEqual(result["locations"][0]["physicalLocation"]["artifactLocation"]["uri"], "sample.py")
        self.assertEqual(result["locations"][0]["physicalLocation"]["region"]["startLine"], 1)

    def test_clean_scan_emits_empty_results(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "clean.py"
            source.write_text("value = 1\n", encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, str(ROOT / "docs" / "public" / "kits" / "pcr_lint.py"), "clean.py", "--sarif"],
                cwd=tmp,
                text=True,
                capture_output=True,
                check=False,
            )

        self.assertEqual(proc.returncode, 0, proc.stderr)
        document = json.loads(proc.stdout)
        self.assertEqual(document["runs"][0]["results"], [])
        self.assertEqual(len(document["runs"][0]["tool"]["driver"]["rules"]), 6)


if __name__ == "__main__":
    unittest.main()
