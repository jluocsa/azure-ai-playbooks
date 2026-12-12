#!/usr/bin/env node
/**
 * Enterprise Azure AI & Microsoft Foundry Architecture Playbooks
 * Closed-Loop Autonomous Self-Improvement Daemon (`hub-improver` + `hub-arb-reviewer` + `hub-pr-fixer`)
 *
 * Guardrails:
 *   - Strict `docs/**` sandbox: `hub-improver` may ONLY modify files passing `isAllowedFixPath()`
 *     (under `docs/**`, excluding `docs/public/video/**`; zero governance/script/workflow edits).
 *   - Zero `.sanitize-local.txt` exposure during LLM editing; trusted sanitizer runs after editing.
 *   - 24h rolling merge cap (`AUTO_IMPROVE_MAX_DAILY_MERGES`, default 2) & remote pause (`PAUSE_AUTO_IMPROVE`).
 *   - Immutable SHA + base-SHA binding: delegates PR review, commit-bound approval, and atomic
 *     `--match-head-commit` squash-merge to hardened `scripts/pr-agent-review.mjs` (loaded from trusted ROOT),
 *     with bounded `scripts/pr-auto-fix.mjs` fallback (max 2 attempts) on docs verification/ARB findings.
 *
 * Modes:
 *   node scripts/auto-improve-daemon.mjs --once          # Review open PRs + run 1 improvement cycle + review/merge/publish
 *   node scripts/auto-improve-daemon.mjs --watch         # Continuous background loop (default 60m cooldown, max 2/24h)
 *   node scripts/auto-improve-daemon.mjs --improve-only  # Open 1 candidate Draft PR without merging
 *   node scripts/auto-improve-daemon.mjs --review-only   # Audit, approve, squash-merge & publish open improve/auto-* PRs
 *   node scripts/auto-improve-daemon.mjs --self-test     # Deterministic unit checks
 */

import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArbVerdict, resolveCopilotLoader } from './pr-agent-review.mjs'
import { isAllowedFixPath } from './pr-auto-fix.mjs'

const SELF = path.resolve(fileURLToPath(import.meta.url))
const ROOT = path.resolve(path.dirname(SELF), '..')
const REPO_SLUG = process.env.HUB_GITHUB_REPO || 'jluocsa/azure-ai-playbooks'
const INTERVAL_MINUTES = Math.max(5, Number(process.env.AUTO_IMPROVE_INTERVAL_MINUTES || 60))
const MAX_DAILY_MERGES = Math.max(0, Number(process.env.AUTO_IMPROVE_MAX_DAILY_MERGES ?? 2))

const PLAYBOOK_TRACKS = [
  { id: 'playbook-01-start', label: 'Playbook 01 · Start & KV Mechanics (docs/playbooks/prompt-caching/start/)', match: /start\/|kv-mechanics|stateless|executive-thesis/i },
  { id: 'playbook-01-qualify', label: 'Playbook 01 · PTU Math, Archetypes & Break-Even (docs/playbooks/prompt-caching/qualify/)', match: /qualify\/|ptu|archetype|breakeven/i },
  { id: 'playbook-01-design', label: 'Playbook 01 · Prefix Order, Anti-Patterns, Sharding & APIM (docs/playbooks/prompt-caching/design/)', match: /design\/|prefix|anti-pattern|wire-control|apim|spillover|shard/i },
  { id: 'playbook-01-govern', label: 'Playbook 01 · 7-Layer Gates, CI/DeepEval, OTel KQL & C1–C15 (validate/ + govern/)', match: /validate\/|govern\/|deepeval|otel|readiness|c1.?c15/i },
  { id: 'regulated-profile', label: 'Regulated Multi-Engagement & Ethical Walls Profile (profiles/)', match: /regulated|ethical-wall|filing-cliff|chargeback/i },
  { id: 'interactive-tools', label: 'Interactive Vue Tools · PTU Calculator & 30-Min Intake Scorecard (theme/components/)', match: /calculator|scorecard|vue|accessibility|wcag|preset/i },
  { id: 'papers-kits-adr', label: 'MIT Kits (pcr_lint.py, KQL), ADR Pilot, White Paper & Operating Model (papers/ + operating-model/)', match: /pcr_lint|kit|kql|adr|whitepaper|operating-model|charter/i },
]

export function rankUnderServedTracks(recentTexts) {
  const scores = new Map(PLAYBOOK_TRACKS.map(t => [t.id, 0]))
  recentTexts.forEach((txt, idx) => {
    const weight = Math.max(1, recentTexts.length - idx)
    for (const track of PLAYBOOK_TRACKS) {
      if (track.match.test(String(txt || ''))) {
        scores.set(track.id, (scores.get(track.id) || 0) + weight)
      }
    }
  })
  return [...PLAYBOOK_TRACKS]
    .sort((a, b) => (scores.get(a.id) || 0) - (scores.get(b.id) || 0))
    .map(t => t.label)
}

export function countRecentAutoMerges(mergedPrs, nowMs = Date.now(), windowHours = 24) {
  const cutoff = nowMs - windowHours * 3600 * 1000
  let count = 0
  for (const pr of mergedPrs || []) {
    if (!String(pr.headRefName || '').startsWith('improve/auto-')) continue
    const ts = Date.parse(pr.mergedAt || '')
    if (Number.isFinite(ts) && ts >= cutoff) count++
  }
  return count
}

const ALLOWED_IMPROVER_EXTS = new Set(['.md', '.kql', '.py', '.json', '.txt', '.svg', '.css'])

export function validateImproverChangedFiles(changedPaths) {
  const disallowed = []
  for (const rel of changedPaths || []) {
    const norm = String(rel || '').replace(/\\/g, '/').replace(/^\.\//, '')
    const ext = path.extname(norm).toLowerCase()
    // Disallow docs/.vitepress/** and any JS/TS/Vue module extensions so VitePress SSR cannot execute untrusted code.
    if (!isAllowedFixPath(norm) || norm.startsWith('docs/.vitepress/') || !ALLOWED_IMPROVER_EXTS.has(ext)) {
      disallowed.push(`Disallowed path or extension outside strict non-executable docs/** content/kit sandbox: ${rel}`)
    }
  }
  return disallowed
}

export function checkMarkdownHasNoExecutableScripts(markdownText) {
  // Strip fenced code blocks (``` or ~~~) so documentation examples showing HTML/Vue snippets are not flagged,
  // then reject any top-level <script> or <style module> tag that VitePress SSR would compile and execute.
  const withoutFences = String(markdownText || '').replace(/(^|\n)[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n[ \t]*\2[ \t]*(?=\n|$)/g, '\n')
  return !/<script\b/i.test(withoutFences)
}

function validateCandidateWorktreeSafety(wtDir, changedPaths) {
  const errs = validateImproverChangedFiles(changedPaths)
  for (const rel of changedPaths || []) {
    if (!String(rel).toLowerCase().endsWith('.md')) continue
    const full = path.join(wtDir, rel)
    if (!fs.existsSync(full)) continue
    const content = fs.readFileSync(full, 'utf8')
    if (!checkMarkdownHasNoExecutableScripts(content)) {
      errs.push(`Executable <script> block detected in Markdown file (blocked prior to VitePress SSR build): ${rel}`)
    }
  }
  return errs
}

function getGitDir() {
  return execFileSync('git', ['-C', ROOT, 'rev-parse', '--absolute-git-dir'], {
    encoding: 'utf8',
    windowsHide: true,
  }).trim()
}

function pathsConfig() {
  const gitDir = getGitDir()
  return {
    gitDir,
    logPath: path.join(gitDir, 'auto-improve.log'),
    statePath: path.join(gitDir, 'auto-improve-state.json'),
    ledgerPath: path.join(gitDir, 'auto-improve-ledger.json'),
    pausePath: path.join(gitDir, 'auto-improve.paused'),
    lockPath: path.join(gitDir, 'auto-improve.lock'),
    worktreesDir: path.join(gitDir, 'auto-improve-worktrees'),
  }
}

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`
  console.log(line)
  if (process.env.HUB_DAEMON_STDIO_LOGGED === '1') return
  try {
    const { logPath } = pathsConfig()
    if (fs.existsSync(logPath) && fs.statSync(logPath).size > 5 * 1024 * 1024) {
      fs.renameSync(logPath, `${logPath}.1`)
    }
    fs.appendFileSync(logPath, `${line}\n`, 'utf8')
  } catch {}
}

function updateState(patch) {
  try {
    const { statePath } = pathsConfig()
    let prev = {}
    if (fs.existsSync(statePath)) {
      try {
        prev = JSON.parse(fs.readFileSync(statePath, 'utf8'))
      } catch {}
    }
    const now = new Date().toISOString()
    fs.writeFileSync(
      statePath,
      JSON.stringify({ ...prev, ...patch, pid: process.pid, platform: process.platform, heartbeatAt: now, updatedAt: now }, null, 2),
      'utf8'
    )
  } catch {}
}

function readLedger() {
  try {
    const { ledgerPath } = pathsConfig()
    if (fs.existsSync(ledgerPath)) {
      return JSON.parse(fs.readFileSync(ledgerPath, 'utf8'))
    }
  } catch {}
  return { entries: [], queuedBacklog: [], rejectedLessons: [] }
}

function recordLedgerUpdate({ mergedPr, rejectedLesson, nextBacklog }) {
  try {
    const { ledgerPath } = pathsConfig()
    const cur = readLedger()
    const entries = Array.isArray(cur.entries) ? cur.entries : []
    let queuedBacklog = Array.isArray(cur.queuedBacklog) ? cur.queuedBacklog : []
    const rejectedLessons = Array.isArray(cur.rejectedLessons) ? cur.rejectedLessons : []

    if (mergedPr) {
      entries.unshift({ ...mergedPr, recordedAt: new Date().toISOString() })
      const lowerTitle = String(mergedPr.title || '').toLowerCase()
      queuedBacklog = queuedBacklog.filter(item => !lowerTitle.includes(String(item).toLowerCase().slice(0, 24)))
    }
    if (Array.isArray(nextBacklog) && nextBacklog.length > 0) {
      const seen = new Set(queuedBacklog.map(s => String(s).trim().toLowerCase()))
      for (const item of nextBacklog) {
        const clean = String(item || '').trim()
        if (clean && !seen.has(clean.toLowerCase())) {
          queuedBacklog.push(clean)
          seen.add(clean.toLowerCase())
        }
      }
    }
    if (rejectedLesson) {
      rejectedLessons.unshift({ ...rejectedLesson, recordedAt: new Date().toISOString() })
    }

    fs.writeFileSync(
      ledgerPath,
      JSON.stringify(
        {
          entries: entries.slice(0, 40),
          queuedBacklog: queuedBacklog.slice(0, 20),
          rejectedLessons: rejectedLessons.slice(0, 12),
          updatedAt: new Date().toISOString(),
        },
        null,
        2
      ),
      'utf8'
    )
  } catch {}
}

function appendStepSummary(markdown) {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY
  if (!summaryFile) return
  try {
    fs.appendFileSync(summaryFile, `${markdown}\n\n`, 'utf8')
  } catch {}
}

function buildChildEnv(baseEnv = process.env) {
  const envCopy = { ...baseEnv }
  const pathKey = Object.keys(envCopy).find(k => k.toUpperCase() === 'PATH') || 'PATH'
  const rawPath = envCopy[pathKey] || process.env.PATH || process.env.Path || ''
  const extraDirs = [path.dirname(process.execPath)]
  if (process.platform !== 'win32') {
    extraDirs.push('/opt/homebrew/bin', '/usr/local/bin', '/usr/bin', '/bin')
  }
  const mergedPath = [...new Set([...extraDirs, ...rawPath.split(path.delimiter).filter(Boolean)])].join(path.delimiter)
  delete envCopy.Path
  delete envCopy.PATH
  envCopy[process.platform === 'win32' ? 'Path' : 'PATH'] = mergedPath
  if (process.platform === 'win32') envCopy.PATH = mergedPath
  envCopy.GIT_TERMINAL_PROMPT = '0'
  envCopy.GCM_INTERACTIVE = 'never'
  envCopy.PYTHONUTF8 = '1'
  envCopy.PYTHONIOENCODING = 'utf-8'
  envCopy.BYPASS_PR_HOOK = '1'
  envCopy.CI = '1'
  return envCopy
}

function runCmd(cmd, args, { cwd = ROOT, env = process.env, timeout = 300000, allowFail = false } = {}) {
  const res = spawnSync(cmd, args, {
    cwd,
    env: buildChildEnv(env),
    encoding: 'utf8',
    timeout,
    windowsHide: true,
    maxBuffer: 30 * 1024 * 1024,
  })
  if (res.error && !allowFail) throw res.error
  if (res.status !== 0 && !allowFail) {
    throw new Error(`${cmd} ${args.join(' ')} exited ${res.status}: ${(res.stderr || res.stdout || '').trim().slice(0, 800)}`)
  }
  return res
}

function runCopilotAgent(args, options = {}) {
  const loaderJs = resolveCopilotLoader()
  if (!loaderJs) throw new Error('Could not locate @github/copilot/npm-loader.js in local or global npm root.')
  return runCmd(process.execPath, [loaderJs, ...args], options)
}

function resolveGhToken() {
  if (process.env.COPILOT_GITHUB_TOKEN) return process.env.COPILOT_GITHUB_TOKEN.trim()
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN.trim()
  return runCmd('gh', ['auth', 'token']).stdout.trim()
}

function isRemotelyPaused() {
  if (process.env.PAUSE_AUTO_IMPROVE === 'true') return true
  const res = runCmd('gh', ['variable', 'get', 'PAUSE_AUTO_IMPROVE', '-R', REPO_SLUG], {
    allowFail: true,
    timeout: 15000,
  })
  return res.status === 0 && res.stdout.trim().toLowerCase() === 'true'
}

function buildUnprivilegedBuildEnv(baseEnv = process.env) {
  const envCopy = buildChildEnv(baseEnv)
  for (const key of Object.keys(envCopy)) {
    if (/^(GH_TOKEN|GITHUB_TOKEN|COPILOT_GITHUB_TOKEN|HUB_AUTOMATION_PAT|AUTO_REVIEWER_GH_TOKEN|MODELS_TOKEN|SANITIZE_LOCAL_DENYLIST)$/i.test(key)) {
      delete envCopy[key]
    }
  }
  return envCopy
}

function isDailyMergeCapReached() {
  if (MAX_DAILY_MERGES <= 0) return { capped: false, count: 0 }
  const res = runCmd(
    'gh',
    [
      'pr',
      'list',
      '-R',
      REPO_SLUG,
      '--state',
      'merged',
      '--search',
      'head:improve/auto-',
      '--limit',
      '50',
      '--json',
      'number,headRefName,mergedAt',
    ],
    { allowFail: true, timeout: 30000 }
  )
  if (res.status !== 0) {
    return { capped: true, count: MAX_DAILY_MERGES, reason: 'Failed to query merged PR history (fail-closed daily cap).' }
  }
  const mergedPrs = JSON.parse(res.stdout || '[]')
  const count = countRecentAutoMerges(mergedPrs)
  return {
    capped: count >= MAX_DAILY_MERGES,
    count,
    reason: count >= MAX_DAILY_MERGES ? `Reached 24h cap (${count}/${MAX_DAILY_MERGES} merged improve/auto-* PRs).` : '',
  }
}

function unlinkWorktreeNodeModules(wtModules) {
  try {
    if (fs.lstatSync(wtModules).isSymbolicLink()) fs.unlinkSync(wtModules)
  } catch {}
}

async function withWorktree(setupArgs, fn) {
  const { worktreesDir } = pathsConfig()
  fs.mkdirSync(worktreesDir, { recursive: true })
  runCmd('git', ['-C', ROOT, 'worktree', 'prune'], { allowFail: true })
  runCmd('git', ['-C', ROOT, 'fetch', 'origin', '--prune'])

  const wtDir = path.join(worktreesDir, `wt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`)
  runCmd('git', ['-C', ROOT, 'worktree', 'add', ...setupArgs(wtDir)])

  const rootModules = path.join(ROOT, 'node_modules')
  const wtModules = path.join(wtDir, 'node_modules')
  if (fs.existsSync(rootModules) && !fs.existsSync(wtModules)) {
    fs.symlinkSync(rootModules, wtModules, process.platform === 'win32' ? 'junction' : 'dir')
  }

  try {
    return await fn(wtDir)
  } finally {
    unlinkWorktreeNodeModules(wtModules)
    runCmd('git', ['-C', ROOT, 'worktree', 'remove', '--force', wtDir], { allowFail: true })
    fs.rmSync(wtDir, { recursive: true, force: true })
  }
}

function copyLocalSanitizeList(wtDir) {
  const src = path.join(ROOT, '.sanitize-local.txt')
  const dst = path.join(wtDir, '.sanitize-local.txt')
  if (fs.existsSync(src)) fs.copyFileSync(src, dst)
}

function cleanTransientFiles(wtDir) {
  for (const name of ['.sanitize-local.txt', '.auto-improve-proposal.json']) {
    const p = path.join(wtDir, name)
    if (fs.existsSync(p)) fs.rmSync(p, { force: true })
  }
}

function runTrustedVerifySuite(wtDir, { allowFail = false } = {}) {
  const stdoutParts = []
  const stderrParts = []

  // Step 1: Run trusted sanitizer FIRST with ephemeral `.sanitize-local.txt`, then IMMEDIATELY scrub
  // `.sanitize-local.txt` and restore `scripts/check-sanitized.mjs` BEFORE any candidate build code executes.
  copyLocalSanitizeList(wtDir)
  const wtSan = path.join(wtDir, 'scripts', 'check-sanitized.mjs')
  fs.copyFileSync(path.join(ROOT, 'scripts', 'check-sanitized.mjs'), wtSan)
  let sanRes
  try {
    sanRes = runCmd(process.execPath, [wtSan], { cwd: wtDir, timeout: 120000, allowFail: true })
  } finally {
    runCmd('git', ['checkout', '--', 'scripts/check-sanitized.mjs'], { cwd: wtDir, allowFail: true })
    cleanTransientFiles(wtDir)
  }

  if (sanRes.stdout) stdoutParts.push(`[check:sanitized (trusted)] ${sanRes.stdout.trim()}`)
  if (sanRes.stderr) stderrParts.push(`[check:sanitized (trusted)] ${sanRes.stderr.trim()}`)
  if (sanRes.status !== 0) {
    const failure = { status: sanRes.status || 1, failedStep: 'check:sanitized (trusted)', stdout: stdoutParts.join('\n'), stderr: stderrParts.join('\n') }
    if (!allowFail) throw new Error(`Verify step "${failure.failedStep}" failed:\n${failure.stderr || failure.stdout}`)
    return failure
  }

  // Step 2: Run VitePress build + HTML link check with ALL GitHub/Copilot secret tokens stripped from env
  // and with zero `.sanitize-local.txt` present on disk.
  const unprivEnv = buildUnprivilegedBuildEnv(process.env)
  const buildSteps = [
    { name: 'docs:build', cmd: process.execPath, args: [path.join(ROOT, 'node_modules', 'vitepress', 'bin', 'vitepress.js'), 'build', 'docs'] },
    { name: 'check:links (self-test)', cmd: process.execPath, args: [path.join(ROOT, 'scripts', 'run-python.mjs'), path.join(ROOT, 'scripts', 'check-links.py'), '--self-test'] },
    {
      name: 'check:links (site)',
      cmd: process.execPath,
      args: [path.join(ROOT, 'scripts', 'run-python.mjs'), path.join(ROOT, 'scripts', 'check-links.py'), path.join(wtDir, 'docs', '.vitepress', 'dist')],
    },
  ]

  for (const step of buildSteps) {
    const res = runCmd(step.cmd, step.args, { cwd: wtDir, env: unprivEnv, timeout: 240000, allowFail: true })
    if (res.stdout) stdoutParts.push(`[${step.name}] ${res.stdout.trim()}`)
    if (res.stderr) stderrParts.push(`[${step.name}] ${res.stderr.trim()}`)
    if (res.status !== 0) {
      const failure = { status: res.status || 1, failedStep: step.name, stdout: stdoutParts.join('\n'), stderr: stderrParts.join('\n') }
      if (!allowFail) throw new Error(`Verify step "${step.name}" failed:\n${failure.stderr || failure.stdout}`)
      return failure
    }
  }
  return { status: 0, stdout: stdoutParts.join('\n'), stderr: stderrParts.join('\n') }
}

function syncRootMainIfClean() {
  try {
    const branch = runCmd('git', ['-C', ROOT, 'branch', '--show-current'], { allowFail: true }).stdout.trim()
    const dirty = runCmd('git', ['-C', ROOT, 'status', '--porcelain'], { allowFail: true }).stdout.trim()
    if (branch === 'main' && !dirty) {
      runCmd('git', ['-C', ROOT, 'pull', '--ff-only', 'origin', 'main'], { allowFail: true })
    }
  } catch {}
}

function formatStamp() {
  const d = new Date()
  const pad = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
}

async function deployLatestMainToPages() {
  updateState({ status: 'deploying' })
  log('Publishing merged origin/main build to origin/gh-pages...')
  await withWorktree(
    wtDir => ['--detach', wtDir, 'origin/main'],
    async wtDir => {
      copyLocalSanitizeList(wtDir)
      runCmd(process.execPath, [path.join(wtDir, 'scripts', 'deploy-gh-pages.mjs')], {
        cwd: wtDir,
        timeout: 600000,
      })
      cleanTransientFiles(wtDir)
    }
  )
  syncRootMainIfClean()
  log('Live GitHub Pages deployment succeeded.')
}

export async function reviewAndPromoteOpenPrs() {
  if (isRemotelyPaused()) {
    log('Phase A skipped: PAUSE_AUTO_IMPROVE=true set on GitHub repository variables.')
    updateState({ status: 'paused-remote' })
    return 0
  }

  const initialCap = isDailyMergeCapReached()
  if (initialCap.capped) {
    log(`Phase A skipped: ${initialCap.reason}`)
    updateState({ status: 'daily-cap-reached', dailyMerges24h: initialCap.count, dailyMergeCap: MAX_DAILY_MERGES })
    return 0
  }

  updateState({ status: 'reviewing', dailyMerges24h: initialCap.count, dailyMergeCap: MAX_DAILY_MERGES })
  const listRes = runCmd('gh', [
    'pr',
    'list',
    '-R',
    REPO_SLUG,
    '--state',
    'open',
    '--json',
    'number,title,headRefName,headRefOid,baseRefName,isDraft,url,author,headRepository,headRepositoryOwner',
  ])
  const [baseOwner = '', baseRepo = ''] = REPO_SLUG.split('/')
  const allowedAuthors = new Set([baseOwner.toLowerCase(), 'github-actions', 'github-actions[bot]', 'app/github-actions'])
  const openPrs = JSON.parse(listRes.stdout || '[]')
    .filter(pr => {
      if (!String(pr.headRefName || '').startsWith('improve/auto-')) return false
      const sameRepo =
        String(pr.headRepositoryOwner?.login || '').toLowerCase() === baseOwner.toLowerCase() &&
        String(pr.headRepository?.name || '').toLowerCase() === baseRepo.toLowerCase()
      const allowedAuthor = allowedAuthors.has(String(pr.author?.login || '').toLowerCase())
      if (!sameRepo || !allowedAuthor) {
        log(`Phase A: Skipping ineligible PR #${pr.number} (sameRepo=${sameRepo}, author=${pr.author?.login || 'unknown'}).`)
        return false
      }
      return Boolean(pr.headRefOid)
    })
    .sort((a, b) => a.number - b.number)

  if (openPrs.length === 0) {
    log('Phase A: 0 open eligible improve/auto-* PRs awaiting review.')
    return 0
  }

  let mergedCount = 0
  const reviewerEnv = process.env.AUTO_REVIEWER_GH_TOKEN
    ? { ...process.env, GH_TOKEN: process.env.AUTO_REVIEWER_GH_TOKEN, GITHUB_TOKEN: process.env.AUTO_REVIEWER_GH_TOKEN }
    : process.env

  for (const pr of openPrs) {
    if (isRemotelyPaused()) {
      log('Phase A halted mid-batch: PAUSE_AUTO_IMPROVE=true.')
      break
    }
    const curCap = isDailyMergeCapReached()
    if (curCap.capped) {
      log(`Phase A halted mid-batch: ${curCap.reason}`)
      break
    }

    let currentHead = String(pr.headRefOid).trim()
    const baseRef = String(pr.baseRefName || 'main').trim()
    log(`Phase A: Auditing PR #${pr.number} (${pr.headRefName} @ ${currentHead.slice(0, 12)}) — "${pr.title}"`)

    for (let round = 0; round <= 1; round++) {
      let retryWithNewHead = ''
      await withWorktree(
        wtDir => ['--detach', wtDir, currentHead],
        async wtDir => {
          const baseSha = runCmd('git', ['rev-parse', `origin/${baseRef}`], { cwd: wtDir }).stdout.trim()
          const mergeCheck = runCmd('git', ['merge', '--no-edit', baseSha], { cwd: wtDir, allowFail: true })
          if (mergeCheck.status !== 0) {
            runCmd('git', ['merge', '--abort'], { cwd: wtDir, allowFail: true })
            const msg = `❌ **Autonomous ARB Reviewer — REJECTED (Merge Conflict with \`${baseRef}\`)**\n\nClosing stale branch \`${pr.headRefName}\`.`
            runCmd('gh', ['pr', 'comment', String(pr.number), '-R', REPO_SLUG, '--body', msg], { allowFail: true })
            runCmd('gh', ['pr', 'close', String(pr.number), '-R', REPO_SLUG, '--delete-branch'], { allowFail: true })
            log(`PR #${pr.number} conflicted with ${baseRef}; closed cleanly.`)
            return
          }

          const changedFiles = runCmd('git', ['diff', '--name-only', '--no-renames', `${baseSha}...HEAD`], { cwd: wtDir })
            .stdout.split(/\r?\n/)
            .map(s => s.trim())
            .filter(Boolean)

          const sandboxViolations = validateCandidateWorktreeSafety(wtDir, changedFiles)
          if (changedFiles.length === 0 || sandboxViolations.length > 0) {
            const reason = changedFiles.length === 0 ? 'Zero net file changes.' : sandboxViolations.join('; ')
            const msg = `❌ **Autonomous ARB Reviewer — REJECTED (Strict \`docs/**\` Sandbox Boundary)**\n\n- ${reason}`
            runCmd('gh', ['pr', 'comment', String(pr.number), '-R', REPO_SLUG, '--body', msg], { allowFail: true })
            runCmd('gh', ['pr', 'close', String(pr.number), '-R', REPO_SLUG, '--delete-branch'], { allowFail: true })
            recordLedgerUpdate({ rejectedLesson: { prNumber: pr.number, title: pr.title, reason } })
            log(`PR #${pr.number} rejected by docs/** sandbox guard: ${reason}`)
            return
          }

          const verifyRes = runTrustedVerifySuite(wtDir, { allowFail: true })
          if (verifyRes.status !== 0) {
            const isSanFailure = String(verifyRes.failedStep || '').includes('sanitized')
            const errOut = `${verifyRes.stdout || ''}\n${verifyRes.stderr || ''}`.trim()
            if (round === 0 && !isSanFailure) {
              const reasonFile = path.join(os.tmpdir(), `improve-fix-reason-${pr.number}-${Date.now()}.txt`)
              const resultFile = path.join(os.tmpdir(), `improve-fix-result-${pr.number}-${Date.now()}.json`)
              fs.writeFileSync(reasonFile, errOut, 'utf8')
              try {
                runCmd(
                  process.execPath,
                  [
                    path.join(ROOT, 'scripts', 'pr-auto-fix.mjs'),
                    '--pr',
                    String(pr.number),
                    '--expected-head',
                    currentHead,
                    '--expected-base-sha',
                    baseSha,
                    '--failure-stage',
                    'verify',
                    '--reason-file',
                    reasonFile,
                    '--repo-dir',
                    ROOT,
                    '--rubric-dir',
                    ROOT,
                    '--result-file',
                    resultFile,
                  ],
                  { cwd: ROOT, timeout: 420000, allowFail: true }
                )
                if (fs.existsSync(resultFile)) {
                  const fix = JSON.parse(fs.readFileSync(resultFile, 'utf8'))
                  if (fix.fixed && fix.newHeadSha) {
                    retryWithNewHead = fix.newHeadSha
                    return
                  }
                }
              } finally {
                fs.rmSync(reasonFile, { force: true })
                fs.rmSync(resultFile, { force: true })
              }
            }
            // Never echo raw sanitization diagnostics into public PR comments or persistent ledgers.
            const msg = isSanFailure
              ? '❌ **Autonomous ARB Reviewer — REJECTED (Sanitization Gate Failed)**\n\nRaw diagnostic details are intentionally withheld from public PR comments to avoid echoing matched identifiers. Run `npm run check:sanitized` locally to inspect and remediate.'
              : `❌ **Autonomous ARB Reviewer — REJECTED (Verify Failed: ${verifyRes.failedStep})**\n\n\`\`\`text\n${errOut.slice(-1200)}\n\`\`\``
            const ledgerReason = isSanFailure
              ? 'Trusted sanitization gate failed (details redacted).'
              : errOut.slice(-240)
            runCmd('gh', ['pr', 'comment', String(pr.number), '-R', REPO_SLUG, '--body', msg], { allowFail: true })
            runCmd('gh', ['pr', 'close', String(pr.number), '-R', REPO_SLUG, '--delete-branch'], { allowFail: true })
            recordLedgerUpdate({ rejectedLesson: { prNumber: pr.number, title: pr.title, reason: ledgerReason } })
            log(`PR #${pr.number} failed deterministic verify (${verifyRes.failedStep}); closed.`)
            return
          }

          // Delegate review, commit-bound approval & atomic `--match-head-commit` squash-merge to hardened pr-agent-review.mjs
          const reviewRes = runCmd(
            process.execPath,
            [
              path.join(ROOT, 'scripts', 'pr-agent-review.mjs'),
              '--pr',
              String(pr.number),
              '--expected-head',
              currentHead,
              '--expected-base-sha',
              baseSha,
              '--candidate-dir',
              wtDir,
              '--rubric-dir',
              ROOT,
            ],
            {
              cwd: ROOT,
              env: { ...reviewerEnv, GITHUB_REPOSITORY: REPO_SLUG },
              timeout: 600000,
              allowFail: true,
            }
          )

          if (reviewRes.status === 0) {
            const stateNow = runCmd('gh', ['pr', 'view', String(pr.number), '-R', REPO_SLUG, '--json', 'state', '--jq', '.state'], {
              allowFail: true,
            }).stdout.trim()
            if (stateNow.toUpperCase() === 'MERGED') {
              mergedCount++
              log(`✅ PR #${pr.number} @ ${currentHead.slice(0, 12)} ARB-approved and squash-merged into ${baseRef}!`)
              recordLedgerUpdate({ mergedPr: { number: pr.number, title: pr.title, url: pr.url, branch: pr.headRefName } })
              updateState({ lastMergedPrUrl: pr.url, lastMergedAt: new Date().toISOString() })
            }
          } else {
            const errSummary = `${reviewRes.stdout || ''}\n${reviewRes.stderr || ''}`.trim().slice(-300)
            recordLedgerUpdate({ rejectedLesson: { prNumber: pr.number, title: pr.title, reason: errSummary } })
            log(`PR #${pr.number} rejected by pr-agent-review: ${errSummary}`)
          }
        }
      )

      if (retryWithNewHead) {
        currentHead = retryWithNewHead
        log(`PR #${pr.number}: re-auditing bounded auto-fix commit ${currentHead.slice(0, 12)}...`)
        continue
      }
      break
    }
  }

  if (mergedCount > 0) {
    await deployLatestMainToPages()
    try {
      const cur = JSON.parse(fs.readFileSync(pathsConfig().statePath, 'utf8'))
      updateState({ prsApprovedAndMerged: (cur.prsApprovedAndMerged || 0) + mergedCount })
    } catch {}
  }

  return mergedCount
}

function buildSelfImprovementBrief() {
  const mergedRes = runCmd(
    'gh',
    ['pr', 'list', '-R', REPO_SLUG, '--state', 'merged', '--limit', '12', '--json', 'number,title,body,headRefName,mergedAt'],
    { allowFail: true }
  )
  let mergedPrs = []
  try {
    mergedPrs = JSON.parse(mergedRes.stdout || '[]')
  } catch {}

  const closedRes = runCmd(
    'gh',
    ['pr', 'list', '-R', REPO_SLUG, '--state', 'closed', '--limit', '10', '--json', 'number,title,headRefName,mergedAt'],
    { allowFail: true }
  )
  let rejectedPrs = []
  try {
    rejectedPrs = JSON.parse(closedRes.stdout || '[]').filter(
      p => !p.mergedAt && String(p.headRefName || '').startsWith('improve/auto-')
    )
  } catch {}

  const ledger = readLedger()
  const backlogCandidates = [...(ledger.queuedBacklog || [])]
  for (const pr of mergedPrs.slice(0, 5)) {
    const body = String(pr.body || '')
    const secMatch = body.match(/## Queued Next-Cycle Candidates\s+([\s\S]*?)(?:\n## |\s*$)/i)
    if (secMatch) {
      for (const line of secMatch[1].split(/\r?\n/)) {
        const m = line.match(/^-\s+(.+)$/)
        if (m && m[1].trim()) backlogCandidates.push(m[1].trim())
      }
    }
  }

  const dedupedBacklog = []
  const seen = new Set()
  const mergedTitlesLower = mergedPrs.map(p => String(p.title || '').toLowerCase())
  for (const item of backlogCandidates) {
    const key = item.toLowerCase()
    const alreadyDone = mergedTitlesLower.some(t => t.includes(key.slice(0, 22)))
    if (!seen.has(key) && !alreadyDone) {
      seen.add(key)
      dedupedBacklog.push(item)
    }
  }

  const priorityTracks = rankUnderServedTracks(
    mergedPrs.map(p => `${p.title} ${(p.body || '').slice(0, 300)}`)
  )
  const recentLessons = [
    ...(ledger.rejectedLessons || []).slice(0, 4).map(r => `PR #${r.prNumber || '?'} (${r.title}): ${r.reason}`),
    ...rejectedPrs.slice(0, 3).map(r => `Closed unmerged PR #${r.number}: "${r.title}" — avoid repeating.`),
  ].slice(0, 5)

  return {
    mergedSummary: mergedPrs.map(p => `#${p.number}: ${p.title}`),
    priorityTracks: priorityTracks.slice(0, 3),
    queuedBacklog: dedupedBacklog.slice(0, 6),
    recentLessons,
  }
}

export async function runImprovementCycle() {
  if (isRemotelyPaused()) {
    log('Phase B skipped: PAUSE_AUTO_IMPROVE=true set on GitHub repository variables.')
    updateState({ status: 'paused-remote' })
    return null
  }

  const capStatus = isDailyMergeCapReached()
  if (capStatus.capped) {
    log(`Phase B skipped: ${capStatus.reason}`)
    updateState({ status: 'daily-cap-reached', dailyMerges24h: capStatus.count, dailyMergeCap: MAX_DAILY_MERGES })
    return null
  }

  const openCheck = runCmd(
    'gh',
    ['pr', 'list', '-R', REPO_SLUG, '--state', 'open', '--json', 'number,headRefName'],
    { allowFail: true }
  )
  try {
    const stillOpen = JSON.parse(openCheck.stdout || '[]').filter(p =>
      String(p.headRefName || '').startsWith('improve/auto-')
    )
    if (stillOpen.length > 0) {
      log(`Phase B deferred: open automated PR #${stillOpen[0].number} already exists.`)
      return null
    }
  } catch {}

  updateState({ status: 'improving', dailyMerges24h: capStatus.count, dailyMergeCap: MAX_DAILY_MERGES })
  const branchName = `improve/auto-${formatStamp()}`
  const ghToken = resolveGhToken()
  const brief = buildSelfImprovementBrief()
  let createdPrNumber = null

  log(`Phase B: Starting docs/**-sandboxed self-improvement cycle on branch ${branchName}...`)

  await withWorktree(
    wtDir => ['-b', branchName, wtDir, 'origin/main'],
    async wtDir => {
      // Confirm clean baseline BEFORE LLM invocation, then unlink node_modules so LLM has zero access to shared dependencies
      runTrustedVerifySuite(wtDir)
      unlinkWorktreeNodeModules(path.join(wtDir, 'node_modules'))

      const prompt = [
        `Execute one complete governed self-improvement cycle inside this worktree (branch: ${branchName}).`,
        ``,
        `=== SELF-RECURSIVE MEMORY & PRIORITY BRIEF ===`,
        `Recently merged PRs (do NOT duplicate these):`,
        ...(brief.mergedSummary.length ? brief.mergedSummary.map(s => `  - ${s}`) : ['  - (none)']),
        ``,
        `Top Under-Served Priority Tracks (prefer picking from #1 or #2 for balanced coverage):`,
        ...brief.priorityTracks.map((t, i) => `  ${i + 1}. ${t}`),
        ``,
        ...(brief.queuedBacklog.length
          ? [
              `Queued Backlog Candidates from Prior Cycles:`,
              ...brief.queuedBacklog.map(b => `  - ${b}`),
              ``,
            ]
          : []),
        ...(brief.recentLessons.length
          ? [
              `Past ARB Rejection Guardrails (do NOT repeat these failure patterns):`,
              ...brief.recentLessons.map(l => `  - ${l}`),
              ``,
            ]
          : []),
        `=== STRICT EXECUTION INSTRUCTIONS ===`,
        `1. STRICT SANDBOX: Edit or create Markdown or MIT kit files ONLY under \`docs/\` (excluding \`docs/.vitepress/**\` and \`docs/public/video/\`) plus \`.auto-improve-proposal.json\`. Never modify \`.github/\`, \`.githooks/\`, \`scripts/\`, \`docs/.vitepress/\`, \`package.json\`, \`action.yml\`, \`LICENSE*\`, or \`README.md\`.`,
        `2. Select ONE surgical, high-ROI, verifiable improvement (for example: harden docs/public/kits/pcr_lint.py with --self-test and self-scan safety, add a concrete ADR/KQL improvement, or sharpen a Playbook 01 / Regulated Profile / Operating Model section with accurate Learn-grounded detail).`,
        `3. Preserve all [M]/[Arch]/[Agree]/[Validate] evidence badges, 100% sanitization, and valid VitePress cleanUrls links.`,
        `4. Write \`.auto-improve-proposal.json\` with pr_title, commit_message, track, what_changed, why_high_roi, sources_cited, self_reflection, and next_backlog (2-3 concrete next-cycle candidates).`,
      ].join('\n')

      // Sandbox: NO shell tool and NO .sanitize-local.txt present during LLM editing.
      const agentRes = runCopilotAgent(
        [
          '-C',
          wtDir,
          '--agent',
          'hub-improver',
          '--available-tools',
          'view',
          'grep',
          'rg',
          'glob',
          'edit',
          'create',
          'apply_patch',
          '--allow-tool',
          'write',
          '--deny-tool',
          'write(.github/*)',
          '--deny-tool',
          'write(.githooks/*)',
          '--deny-tool',
          'write(scripts/*)',
          '--deny-tool',
          'write(package.json)',
          '--deny-tool',
          'write(package-lock.json)',
          '--deny-tool',
          'write(action.yml)',
          '--deny-tool',
          'write(LICENSE*)',
          '--deny-tool',
          'write(docs/.vitepress/*)',
          '--deny-tool',
          'write(README.md)',
          '--disable-builtin-mcps',
          '-s',
          '-p',
          prompt,
        ],
        {
          cwd: wtDir,
          env: { ...process.env, GH_TOKEN: ghToken, COPILOT_GITHUB_TOKEN: ghToken },
          timeout: 600000,
          allowFail: true,
        }
      )

      if (agentRes.status !== 0) {
        log(`hub-improver exited ${agentRes.status}; skipping PR creation. ${(agentRes.stderr || '').slice(-300)}`)
        return
      }

      let proposal = {
        pr_title: `improve(auto): automated playbook enhancement (${branchName})`,
        commit_message: 'improve(docs): automated playbook enhancement',
        track: 'Playbook 01 · Prompt Caching & PTU Readiness',
        what_changed: ['Applied verified surgical docs/** improvement.'],
        why_high_roi: 'Continuous governed playbook quality improvement.',
        sources_cited: ['https://learn.microsoft.com/en-us/azure/foundry/'],
        self_reflection: 'Verified clean across trusted sanitization, VitePress production build, and HTML link integrity gates.',
        next_backlog: [],
      }

      const proposalPath = path.join(wtDir, '.auto-improve-proposal.json')
      if (fs.existsSync(proposalPath)) {
        try {
          proposal = { ...proposal, ...JSON.parse(fs.readFileSync(proposalPath, 'utf8')) }
        } catch {}
      }

      // Unlink junction before inspecting changed files so node_modules is never scanned or staged
      unlinkWorktreeNodeModules(path.join(wtDir, 'node_modules'))

      // Enforce strict docs/** content/kit sandbox BEFORE running VitePress build (zero untrusted code execution)
      const statusLines = runCmd('git', ['status', '--porcelain'], { cwd: wtDir })
        .stdout.split(/\r?\n/)
        .map(s => s.trimEnd())
        .filter(Boolean)
      const candidatePaths = statusLines
        .map(line => line.slice(3).trim().replace(/^"|"$/g, ''))
        .filter(p => p && p !== '.auto-improve-proposal.json')

      if (candidatePaths.length === 0) {
        log(`No content/kit changes produced on ${branchName}; skipping PR.`)
        return
      }

      const preBuildSandboxErrs = validateCandidateWorktreeSafety(wtDir, candidatePaths)
      if (preBuildSandboxErrs.length > 0) {
        log(`Aborting before build: strict docs/** content/kit sandbox violation (${preBuildSandboxErrs.join(', ')})`)
        return
      }

      // Restore node_modules junction solely for VitePress build & link verification (trusted base theme only)
      const rootModules = path.join(ROOT, 'node_modules')
      const wtModules = path.join(wtDir, 'node_modules')
      if (fs.existsSync(rootModules) && !fs.existsSync(wtModules)) {
        fs.symlinkSync(rootModules, wtModules, process.platform === 'win32' ? 'junction' : 'dir')
      }

      // Independent outer verification (trusted sanitizer -> scrub denylist -> unprivileged VitePress build + HTML links)
      const outerVerify = runTrustedVerifySuite(wtDir, { allowFail: true })
      unlinkWorktreeNodeModules(wtModules)
      if (outerVerify.status !== 0) {
        log(`Outer deterministic verify failed on ${branchName} (${outerVerify.failedStep}); discarding cycle changes.`)
        return
      }

      const statusOut = runCmd('git', ['status', '--porcelain'], { cwd: wtDir }).stdout.trim()
      if (!statusOut) {
        log(`No file changes produced on ${branchName}; skipping PR.`)
        return
      }

      runCmd('git', ['add', '-A'], { cwd: wtDir })
      const stagedFiles = runCmd('git', ['diff', '--cached', '--name-only', '--no-renames'], { cwd: wtDir })
        .stdout.split(/\r?\n/)
        .map(s => s.trim())
        .filter(Boolean)

      const sandboxErrs = validateImproverChangedFiles(stagedFiles)
      if (sandboxErrs.length > 0) {
        log(`Aborting commit: strict docs/** sandbox violation (${sandboxErrs.join(', ')})`)
        return
      }

      const prTitle = String(proposal.pr_title || '').startsWith('improve(auto):')
        ? proposal.pr_title
        : `improve(auto): ${proposal.pr_title}`

      const fullCommitMsg = `${proposal.commit_message}\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
      runCmd('git', ['commit', '-m', fullCommitMsg], { cwd: wtDir })
      runCmd('git', ['push', '-u', 'origin', branchName], { cwd: wtDir })

      recordLedgerUpdate({ nextBacklog: proposal.next_backlog })

      const prBody = [
        '## Summary of Autonomous Playbook Improvement',
        '',
        `- **Track:** \`${proposal.track}\``,
        `- **Branch:** \`${branchName}\``,
        `- **Sandbox:** Strict \`docs/**\` only (${stagedFiles.map(f => `\`${f}\``).join(', ')})`,
        `- **Engineering Impact:** ${proposal.why_high_roi}`,
        ...(proposal.self_reflection ? [`- **Verification Reflection:** ${proposal.self_reflection}`] : []),
        '',
        '## What Changed',
        ...(proposal.what_changed || []).map(item => `- ${item}`),
        '',
        ...(proposal.sources_cited?.length ? ['## Authoritative Sources', ...proposal.sources_cited.map(s => `- ${s}`), ''] : []),
        '## Mandatory 3-Gate Pre-Publication Attestation',
        '- [x] **Gate 1 — Trusted Sanitization (`check-sanitized.mjs`):** Verified clean.',
        '- [x] **Gate 2 — Strict `docs/**` Sandbox & Build (`npm run docs:build`):** Verified clean.',
        '- [x] **Gate 3 — HTML Link Integrity (`scripts/check-links.py`):** Verified clean.',
        ...(proposal.next_backlog?.length ? ['', '## Queued Next-Cycle Candidates', ...proposal.next_backlog.map(b => `- ${b}`)] : []),
      ].join('\n')

      const prOut = runCmd(
        'gh',
        ['pr', 'create', '--repo', REPO_SLUG, '--base', 'main', '--head', branchName, '--draft', '--title', prTitle, '--body', prBody],
        { cwd: wtDir }
      ).stdout.trim()

      const m = prOut.match(/\/pull\/(\d+)/)
      createdPrNumber = m ? Number(m[1]) : null
      log(`Opened Candidate Draft PR: ${prOut}`)
      appendStepSummary(`### 🚀 Opened Candidate PR [${prOut}](${prOut})\n- **Title:** ${prTitle}\n- **Track:** \`${proposal.track}\``)
    }
  )

  return createdPrNumber
}

function acquireLock() {
  const { lockPath } = pathsConfig()
  const tryAtomicCreate = () => {
    const fd = fs.openSync(lockPath, 'wx')
    try {
      fs.writeFileSync(fd, `${process.pid}\n`, 'utf8')
    } finally {
      fs.closeSync(fd)
    }
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      tryAtomicCreate()
      break
    } catch (err) {
      if (err.code !== 'EEXIST') throw err
      const existingPid = Number((fs.existsSync(lockPath) ? fs.readFileSync(lockPath, 'utf8') : '').trim())
      let alive = false
      if (existingPid && existingPid !== process.pid) {
        try {
          process.kill(existingPid, 0)
          alive = true
        } catch (killErr) {
          alive = Boolean(killErr && killErr.code === 'EPERM')
        }
      }
      if (alive) {
        throw new Error(`Another auto-improve-daemon instance is already running (PID ${existingPid}).`)
      }
      if (attempt === 1) {
        throw new Error('Could not acquire atomic daemon lock after removing stale lockfile.')
      }
      try { fs.unlinkSync(lockPath) } catch {}
    }
  }

  const cleanup = () => {
    try {
      if (fs.existsSync(lockPath) && Number(fs.readFileSync(lockPath, 'utf8').trim()) === process.pid) {
        fs.unlinkSync(lockPath)
      }
    } catch {}
  }
  process.on('exit', cleanup)
  process.on('SIGINT', () => { cleanup(); process.exit(0) })
  process.on('SIGTERM', () => { cleanup(); process.exit(0) })
}

async function sleepResponsive(ms) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    updateState({})
    await new Promise(r => setTimeout(r, Math.min(15000, Math.max(1000, end - Date.now()))))
  }
}

function runSelfTest() {
  if (validateImproverChangedFiles(['docs/playbooks/prompt-caching/start/01-executive-thesis.md', 'docs/public/kits/pcr_lint.py']).length !== 0) {
    throw new Error('Expected valid docs/** paths to pass improver sandbox')
  }
  if (validateImproverChangedFiles(['scripts/auto-improve-daemon.mjs', 'README.md', 'docs/public/video/intro.mp4', 'docs/.vitepress/config.mts', 'docs/.vitepress/theme/components/PtuCalculator.vue']).length !== 5) {
    throw new Error('Expected non-docs, docs/.vitepress/**, and video paths to fail improver sandbox')
  }
  if (!checkMarkdownHasNoExecutableScripts('# Safe doc\n\n```html\n<script>console.log(1)</script>\n```\n')) {
    throw new Error('Fenced code example should not be rejected by Markdown script guard')
  }
  if (checkMarkdownHasNoExecutableScripts('# Unsafe doc\n\n<script setup>\nimport fs from "fs"\n</script>\n')) {
    throw new Error('Top-level <script setup> in Markdown must be rejected before VitePress SSR build')
  }
  const unpriv = buildUnprivilegedBuildEnv({ ...process.env, GH_TOKEN: 'secret-tok', COPILOT_GITHUB_TOKEN: 'secret-pat' })
  if (unpriv.GH_TOKEN || unpriv.COPILOT_GITHUB_TOKEN) {
    throw new Error('Expected buildUnprivilegedBuildEnv to strip secret tokens')
  }

  const now = Date.parse('2026-12-12T06:00:00Z')
  const recentCount = countRecentAutoMerges(
    [
      { headRefName: 'improve/auto-1', mergedAt: '2026-12-12T04:00:00Z' },
      { headRefName: 'improve/auto-2', mergedAt: '2026-12-11T10:00:00Z' },
      { headRefName: 'improve/auto-old', mergedAt: '2026-12-10T01:00:00Z' },
      { headRefName: 'feat/human', mergedAt: '2026-12-12T05:00:00Z' },
    ],
    now,
    24
  )
  if (recentCount !== 2) throw new Error(`Expected 2 recent auto merges within 24h, got ${recentCount}`)

  const parsedOk = parseArbVerdict('<arb_verdict>{"verdict":"APPROVE","gate1_sanitization":"PASS","gate2_architecture":"PASS","gate3_ip_safety":"PASS","confidence":0.96,"summary":"Clean.","findings":[]}</arb_verdict>')
  if (parsedOk.verdict !== 'APPROVE') throw new Error('Expected APPROVE verdict')

  const ranked = rankUnderServedTracks(['improve(auto): update ptu calculator', 'improve(auto): pcr_lint kit'])
  if (ranked.length !== PLAYBOOK_TRACKS.length) throw new Error('Unexpected track count')

  console.log('✅ auto-improve-daemon.mjs self-test PASSED (docs/** sandbox, 24h merge cap counter, track balancer & ARB parser verified).')
}

async function main() {
  const mode = process.argv[2] || '--once'
  if (mode === '--self-test') {
    runSelfTest()
    return
  }

  acquireLock()
  const heartbeatTimer = setInterval(() => updateState({}), 30000)
  heartbeatTimer.unref()

  updateState({
    startedAt: new Date().toISOString(),
    mode,
    intervalMinutes: INTERVAL_MINUTES,
    dailyMergeCap: MAX_DAILY_MERGES,
    status: 'starting',
    consecutiveFailures: 0,
    lastError: null,
  })

  if (mode === '--review-only') {
    await reviewAndPromoteOpenPrs()
    updateState({ status: 'idle', lastCycleAt: new Date().toISOString() })
    return
  }

  if (mode === '--improve-only') {
    await runImprovementCycle()
    updateState({ status: 'idle', lastCycleAt: new Date().toISOString() })
    return
  }

  if (mode === '--once') {
    await reviewAndPromoteOpenPrs()
    await runImprovementCycle()
    await reviewAndPromoteOpenPrs()
    updateState({ status: 'idle', lastCycleAt: new Date().toISOString() })
    return
  }

  if (mode === '--watch') {
    log(`Starting continuous Playbooks self-improvement daemon (interval=${INTERVAL_MINUTES}m, cap=${MAX_DAILY_MERGES}/24h, repo=${REPO_SLUG})...`)
    let consecutiveFailures = 0
    while (true) {
      const { pausePath, statePath } = pathsConfig()
      if (fs.existsSync(pausePath)) {
        updateState({ status: 'paused' })
        await sleepResponsive(15000)
        continue
      }

      try {
        await reviewAndPromoteOpenPrs()
        if (!fs.existsSync(pausePath)) {
          await runImprovementCycle()
          await reviewAndPromoteOpenPrs()
        }
        consecutiveFailures = 0
        let completed = 1
        try {
          completed = (JSON.parse(fs.readFileSync(statePath, 'utf8')).cyclesCompleted || 0) + 1
        } catch {}
        const waitMs = INTERVAL_MINUTES * 60 * 1000
        updateState({
          status: 'sleeping',
          cyclesCompleted: completed,
          consecutiveFailures: 0,
          lastCycleAt: new Date().toISOString(),
          nextCycleAt: new Date(Date.now() + waitMs).toISOString(),
          lastError: null,
        })
        await sleepResponsive(waitMs)
      } catch (err) {
        consecutiveFailures++
        const backoffMin = Math.min(120, Math.max(5, Math.pow(2, consecutiveFailures) * 5))
        log(`Cycle error (#${consecutiveFailures}): ${err.message}. Backing off ${backoffMin}m.`)
        updateState({
          status: 'backoff',
          consecutiveFailures,
          lastError: err.message,
          nextCycleAt: new Date(Date.now() + backoffMin * 60 * 1000).toISOString(),
        })
        await sleepResponsive(backoffMin * 60 * 1000)
      }
    }
  }

  throw new Error(`Unknown mode "${mode}". Use --once, --watch, --improve-only, --review-only, or --self-test.`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === SELF) {
  main().catch(err => {
    log(`Fatal daemon error: ${err.message}`)
    updateState({ status: 'error', lastError: err.message })
    process.exit(1)
  })
}
