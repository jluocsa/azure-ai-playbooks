use serde_json::Value;
use std::{path::Path, process::Command};

fn fixture(name: &str) -> String {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures")
        .join(name)
        .to_string_lossy()
        .into_owned()
}

#[test]
fn reports_missing_and_dynamic_keys_without_flagging_ambiguous_calls() {
    let file = fixture("cache-requests.ts");
    let js = fixture("missing-key.js");
    let output = Command::new(env!("CARGO_BIN_EXE_pcr-lint"))
        .args([&file, &js, "--json"])
        .output()
        .unwrap();
    assert_eq!(output.status.code(), Some(1));
    let findings: Vec<Value> = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(findings.len(), 3);
    assert_eq!(findings[0]["rule"], "PCR001");
    assert_eq!(findings[0]["file"], file);
    assert_eq!(findings[0]["line"], 4);
    assert!(findings[0]["message"].as_str().unwrap().contains("omits"));
    assert_eq!(findings[1]["rule"], "PCR001");
    assert_eq!(findings[1]["line"], 7);
    assert!(
        findings[1]["message"]
            .as_str()
            .unwrap()
            .contains("high-cardinality")
    );
    assert_eq!(findings[2]["rule"], "PCR001");
    assert_eq!(findings[2]["file"], js);
    assert_eq!(findings[2]["line"], 3);
}

#[test]
fn accepts_direct_javascript_calls_with_stable_keys() {
    let output = Command::new(env!("CARGO_BIN_EXE_pcr-lint"))
        .args([&fixture("clean.js"), "--json"])
        .output()
        .unwrap();
    assert!(output.status.success());
    assert!(
        serde_json::from_slice::<Vec<Value>>(&output.stdout)
            .unwrap()
            .is_empty()
    );
}

#[test]
fn missing_scan_target_is_an_error_not_an_empty_report() {
    let output = Command::new(env!("CARGO_BIN_EXE_pcr-lint"))
        .args([&fixture("nonexistent.ts"), "--json"])
        .output()
        .unwrap();
    assert_eq!(output.status.code(), Some(2));
    assert!(output.stdout.is_empty());
    assert!(String::from_utf8_lossy(&output.stderr).contains("nonexistent.ts"));
}
