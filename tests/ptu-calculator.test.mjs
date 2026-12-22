// Mounts PtuCalculator.vue with a minimal renderer (no browser) and checks sizing and input guards.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { compileScript, parse } from '@vue/compiler-sfc'
import { build } from 'esbuild'
import { createRenderer, nextTick } from 'vue'

const require = createRequire(import.meta.url)
const componentUrl = new URL('../docs/.vitepress/theme/components/PtuCalculator.vue', import.meta.url)
const { descriptor } = parse(await readFile(componentUrl, 'utf8'))
const compiled = compileScript(descriptor, {
  id: 'ptu-test',
  inlineTemplate: true,
  templateOptions: { compilerOptions: { hoistStatic: false } },
})
const bundle = await build({
  stdin: { contents: compiled.content, loader: 'ts', resolveDir: fileURLToPath(new URL('../', import.meta.url)) },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  plugins: [{
    name: 'vue-runtime',
    setup(builder) {
      builder.onResolve({ filter: /^vue$/ }, () => ({
        path: pathToFileURL(require.resolve('vue/dist/vue.runtime.esm-bundler.js')).href,
        external: true,
      }))
    },
  }],
})
const { default: PtuCalculator } = await import(
  `data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`
)

const copied = []
globalThis.Document = class { activeElement = null }
globalThis.ShadowRoot = class {}
globalThis.document = new globalThis.Document()
Object.defineProperty(globalThis, 'navigator', {
  configurable: true,
  value: { clipboard: { async writeText(text) { copied.push(text) } } },
})

function mountCalculator() {
  const node = (type, text = '') => ({
    type, tagName: type.toUpperCase(), text, props: {}, children: [], parent: null,
    addEventListener() {},
    getRootNode: () => globalThis.document,
    get options() { return this.children.filter(child => child.type === 'option') },
  })
  const renderer = createRenderer({
    createElement: type => node(type),
    createText: text => node('text', text),
    createComment: text => node('comment', text),
    setText(el, text) { el.text = text },
    setElementText(el, text) { el.text = text },
    patchProp(el, key, _previous, value) {
      el.props[key] = value
      if (key === 'value') { el.value = value; el._value = value }
      if (key === 'type') el.type = value
    },
    insert(el, parent, anchor = null) {
      if (el.parent) el.parent.children.splice(el.parent.children.indexOf(el), 1)
      parent.children.splice(anchor ? parent.children.indexOf(anchor) : parent.children.length, 0, el)
      el.parent = parent
    },
    remove(el) {
      el.parent.children.splice(el.parent.children.indexOf(el), 1)
      el.parent = null
    },
    parentNode: el => el.parent,
    nextSibling: el => el.parent?.children[el.parent.children.indexOf(el) + 1] ?? null,
  })
  const root = node('root')
  renderer.createApp(PtuCalculator).mount(root)
  const all = (from = root) => from.children.flatMap(child => [child, ...all(child)])
  const field = label => {
    const wrapper = all().find(el => el.type === 'label' && el.children.some(c => c.text.startsWith(label)))
    assert.ok(wrapper, `missing field: ${label}`)
    return wrapper.children.find(c => c.tagName === 'INPUT' || c.tagName === 'SELECT')
  }
  return {
    field,
    text: () => all().map(el => el.text).join(' '),
    copyButton: () => all().find(el => el.props.class?.includes('ptu-copy-btn')),
    hasEstimate: () => all().some(el => el.props.class === 'ptu-results'),
    alerted: () => all().some(el => el.props.role === 'alert'),
    async set(label, value) {
      field(label).props['onUpdate:modelValue'](value)
      await nextTick()
    },
  }
}

async function assertBlocked(calc, label) {
  assert.ok(calc.alerted(), 'shows the error list')
  assert.ok(!calc.hasEstimate(), 'hides the stale estimate')
  assert.equal(calc.copyButton().props.disabled, true)
  assert.equal(calc.field(label).props['aria-invalid'], true)
  const before = copied.length
  await calc.copyButton().props.onClick()
  assert.equal(copied.length, before, 'exports nothing')
}

test('default scenario keeps the published 170 vs. 435 PTU result', async () => {
  const calc = mountCalculator()
  assert.match(calc.text(), /170 PTUs/)
  assert.match(calc.text(), /435 PTUs \(2\.56/)
  await calc.copyButton().props.onClick()
  assert.match(copied.at(-1), /\*\*170 PTUs\*\*/)
})

test('blank or out-of-range input blocks the estimate until it is corrected', async () => {
  const calc = mountCalculator()
  for (const [label, invalid, valid] of [
    ['Peak RPM', ['', 0, -5, Infinity, 1e20], 100],
    ['Avg Input Tokens', ['', 99, 272001], 10000],
    ['Avg Output Tokens', ['', 9], 500],
    ['Cached Input Share', ['', -1, 99], 80],
  ]) {
    for (const value of invalid) {
      await calc.set(label, value)
      await assertBlocked(calc, label)
      await calc.set(label, valid)
      assert.ok(!calc.alerted() && calc.hasEstimate())
    }
  }
})

test('prompts below 1,024 tokens cannot claim cache savings', async () => {
  const calc = mountCalculator()
  await calc.set('Avg Input Tokens', 500)
  await assertBlocked(calc, 'Cached Input Share')
  await calc.set('Cached Input Share', 0)
  assert.ok(calc.hasEstimate())
  await calc.set('Avg Input Tokens', 1024)
  await calc.set('Cached Input Share', 80)
  assert.ok(calc.hasEstimate())
})

test('GPT-6.2 sizing uses the Learn throughput and 0.05x cached-read weight', async () => {
  const calc = mountCalculator()
  await calc.set('Target Model', 'gpt-6.2-sol')
  // 120k uncached + 800k x 0.05 + 80k writes x 1.25 + 50k output x 5 = 510k / 2,950 = 172.9 -> 175
  assert.match(calc.text(), /175 PTUs/)
  assert.match(calc.text(), /425 PTUs \(2\.43/)
})
