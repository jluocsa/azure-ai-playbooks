---
title: "Copy-Ready Engineering Kits · PCR001–006 Linter & Two-Regime KQL Gate"
description: Previewable, copy-ready Python static AST/regex linter (pcr_lint.py) and Application Insights two-regime KQL release gate for GPT-5.6, GPT-6, and GPT-6.1 migrations.
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Copy-Ready Engineering Kits (`PCR001–006` & KQL Gate)

<PageBrief
  stepLabel="EXECUTABLE MIT KITS"
  readTime="2 min setup"
  problem="Writing static AST linters and normalized PTU KQL queries from scratch slows down migration readiness work."
  takeaway="Zero-dependency pcr_lint.py scans Python/TS/JS/C# repos in seconds, and ptu-cache-release-gate.kql computes two-regime PTU & shard SLOs."
  csaUse="Download or 1-click copy either file below directly into target repositories and Log Analytics workspaces (MIT licensed)."
/>

The Python and KQL artifacts below are rendered directly from the live kit files so you can inspect, copy, or download them into customer repositories.

---

## 1. `PCR001–PCR006` Static CI Linter (`pcr_lint.py`) {#pcr-linter}

Zero-dependency Python 3 AST + regex scanner checking Python, TypeScript, JavaScript, and C# codebases for:

- **`PCR001`:** Missing `prompt_cache_key` (readiness gate `C6`) or high-cardinality `user_id` / `request_id` / `uuid4` / `engagement_id` / `matter_id` / `client_id` / `cost_center` key interpolation on `responses` / `completions` `create`, `stream`, or `parse` calls.
- **`PCR002`:** Live timestamps, UUIDs, or per-request context (`req_ctx`) injected near leading `system` / `developer` prompts or into `instructions`.
- **`PCR003`:** `json.dumps(...)` on tool, schema, context, card, rubric, or taxonomy objects without `sort_keys=True`.
- **`PCR004`:** Dynamic `rag_chunks` / `search_results` placed ahead of static policy or domain methodology.
- **`PCR005`:** Deprecated `prompt_cache_retention` on GPT-5.6+ or `prompt_cache_breakpoint` targeting GPT-5.6 PTU-M.
- **`PCR006`:** Wrapper modules reading `prompt_tokens` or `usage.input_tokens` without extracting `cached_tokens`.

The Python kit runs AST checks for `PCR001`, `PCR003`, deprecated `prompt_cache_retention` (`PCR005`), and `instructions` prompts (`PCR002`) only on `.py` files. Its other checks use text patterns across `.py`, `.ts`, `.js`, and `.cs`. `PCR000` reports a nonexistent scan target or an unparseable Python file instead of returning a clean result.

### Run in Local Dev or Pull-Request CI

```bash
python3 pcr_lint.py ./src
python3 pcr_lint.py ./src --json
```

Raw CLI download: <a :href="withBase('/kits/pcr_lint.py')" download target="_blank" rel="noopener"><strong><code>Download pcr_lint.py</code></strong></a>

<<< @/public/kits/pcr_lint.py{python}

### Rust PCR001 preview for JavaScript and TypeScript {#rust-pcr001-preview}

Use the [opt-in Rust checker](https://github.com/jluocsa/azure-ai-playbooks/tree/main/crates/pcr-lint) to catch missing or visibly high-cardinality cache keys in direct `.responses.create(...)` and `.chat.completions.create(...)` requests. It uses Tree-sitter and runs locally without Azure credentials.

From a checkout, with a stable Rust toolchain:

```bash
cargo run --locked --manifest-path crates/pcr-lint/Cargo.toml -- --json ./src/client.ts
```

Pass one or more `.js` or `.ts` files. The preview checks module-level calls on `const` clients created with a default `openai` import or a named `OpenAI` or `AzureOpenAI` import. It checks inline option objects, not wrappers, computed properties, or spreads. JSON findings use the Python kit's `rule`, `file`, `line`, and `message` fields. Exit codes: `0` for no findings in the supported patterns, `1` for `PCR001` findings, and `2` for an input or parse error.

This is not a replacement for the Python kit or its GitHub Action. It covers only `PCR001` and does not require Cargo for the docs build. To run the preview's fixture tests, use `cargo test --locked --manifest-path crates/pcr-lint/Cargo.toml`.

---

## 2. Two-Regime Application Insights KQL Release Gate {#kql-release-gate}

Evaluates 24-hour `AppDependencies` OpenTelemetry spans across both **pre-GPT-6** (cached reads draw `0` PTU; output `4x`/`6x`/`8x` by generation) and **GPT-6 / 6.1 / 6.2** (`0.10x` / `0.05x` cached read, `1.25x`/`2.5x` write, `5.0x` output, long-context weights above `272K`). The gate fails on unrecognized models, unidentified deployments, missing token counts, unkeyed cacheable calls, or no telemetry, instead of sizing from incomplete data ([status list](/playbooks/prompt-caching/govern/13-otel-kql-gate)). It reports:

- **`DeployPeakNormTPM` & `DeployP95NormTPM`:** Coincident 1-minute normalized TPM across *all* calls on each `(resource, deployment)`—including `<1,024`-token routers and unkeyed calls—to right-size PTU capacity.
- **`HitRatePct`, `CachedSharePct`, `ReadWriteRatio`, `TTFT_p95_ms`, `ShardPeakNormTPM` & `GateStatus`:** Per-node, per-shard cache efficiency against the recommended release SLOs (`>=80%` hit rate, `>=60%` cached share, `>=10:1` R/W ratio).

Raw KQL download: <a :href="withBase('/kits/ptu-cache-release-gate.kql')" download target="_blank" rel="noopener"><strong><code>Download ptu-cache-release-gate.kql</code></strong></a>

<<< @/public/kits/ptu-cache-release-gate.kql{kusto}
