// End-to-end smoke test: builds must already exist in dist/ (`npm run build`).
// Serves dist/, boots Labyrtene in headless Chromium, walks the real run flow
// (title → party draft → sanctum shop → maze map → 3D combat → one resolved turn),
// checks the Korean/English language switch and the scaled stage on phone sizes,
// fails on any console error, and writes screenshots to ./shots/.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const port = 4300 + Math.floor(Math.random() * 500)
const url = `http://127.0.0.1:${port}/`
const out = process.env.SHOTS_DIR ?? 'shots'
mkdirSync(out, { recursive: true })

// Registered /manus-storage assets need the managed preview config when it is installed.
const previewArgs = ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1']
if (existsSync('scripts/manus-game-assets/vite.config.mjs')) previewArgs.push('--config', 'scripts/manus-game-assets/vite.config.mjs')
const server = spawn(process.execPath, previewArgs, { stdio: 'ignore', detached: false })
let browser
const guard = setTimeout(() => fail('timed out'), 240_000)

function cleanup() {
  clearTimeout(guard)
  try { server.kill('SIGTERM') } catch {}
}
async function fail(msg) {
  console.error(`smoke: FAIL — ${msg}`)
  await browser?.close().catch(() => {})
  cleanup()
  process.exit(1)
}

async function waitForServer() {
  for (let i = 0; i < 60; i += 1) {
    try {
      if ((await fetch(url)).ok) return
    } catch {}
    await new Promise(r => setTimeout(r, 250))
  }
  throw new Error('preview server did not start')
}

// Prefer Playwright's bundled Chromium, then installed Google Chrome, then the system Chromium.
const launchArgs = ['--ignore-gpu-blocklist', '--enable-gpu', '--enable-unsafe-swiftshader']
async function launch() {
  const attempts = [{}, { channel: 'chrome' }]
  if (existsSync('/usr/bin/chromium')) attempts.push({ executablePath: '/usr/bin/chromium' })
  for (const extra of attempts) {
    try { return await chromium.launch({ args: launchArgs, ...extra }) } catch {}
  }
  throw new Error('no Chromium build could be launched')
}

async function openGame(context, errors) {
  const page = await context.newPage()
  page.on('console', m => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', e => errors.push(String(e)))
  page.on('response', r => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.url()}`))
  await page.goto(url)
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30_000 })
  await page.waitForSelector('#scTitle.on', { timeout: 10_000 })
  await page.waitForTimeout(1200)
  return page
}

const ev = (page, fn, arg) => page.evaluate(fn, arg)
const state = page => ev(page, () => ({ state: window.__labyrtene.Game.state, mode: window.__labyrtene.Game.mode }))
const onScreen = page => ev(page, () => [...document.querySelectorAll('.screen.on')].map(e => e.id))

async function switchLanguage(page, lang) {
  await page.click('#cfgModal .langBtn[data-lang="' + lang + '"]')
  await page.waitForFunction(l => document.documentElement.lang === l, lang, { timeout: 5000 })
  await page.click('#cfgClose')
}

async function assertStageFits(page, label) {
  const problem = await ev(page, () => {
    const r = document.getElementById('stage16x9').getBoundingClientRect()
    const vw = window.visualViewport?.width ?? window.innerWidth
    const vh = window.visualViewport?.height ?? window.innerHeight
    const box = `[${r.left.toFixed(0)},${r.top.toFixed(0)},${r.right.toFixed(0)},${r.bottom.toFixed(0)}] in ${vw}x${vh}`
    if (r.width < 100 || r.height < 56) return `game stage is not scaled up: ${box}`
    if (r.left < -1 || r.top < -1 || r.right > vw + 1 || r.bottom > vh + 1) return `game stage is clipped: ${box}`
    if (document.documentElement.scrollWidth > vw + 1) return 'page scrolls horizontally'
    return ''
  })
  if (problem) throw new Error(`${label}: ${problem}`)
}

/** Hires the three heroes and enters the intro shop with the first sanctum blessing. */
async function reachShop(page) {
  await page.click('#tStart')
  await page.waitForFunction(() => document.querySelector('#scDraft.on'), null, { timeout: 8000 })
  await page.click('#btnHire')
  await page.waitForFunction(() => !document.querySelector('#btnGo').disabled, null, { timeout: 40_000 })
  const party = await ev(page, () => window.__labyrtene.Game.party.map(id => id))
  const attrs = await ev(page, () => window.__labyrtene.Game.party.map(id => id.slice(0, 3)))
  if (party.length !== 3 || new Set(attrs).size !== 3) throw new Error(`draft did not fill one hero per attribute: ${JSON.stringify(party)}`)
  await page.click('#btnGo')
  await page.waitForFunction(() => document.querySelector('#scShop.on'), null, { timeout: 8000 })
  await page.waitForSelector('#sanctumChoices .sanctum-choice', { timeout: 8000 })
  return party
}

try {
  await waitForServer()
  browser = await launch()
  const errors = []

  // ---------- Full run flow in Korean (default language) ----------
  const kr = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: 'ko-KR' })
  const page = await openGame(kr, errors)
  if ((await state(page)).state !== 'TITLE') throw new Error('boot did not land on the title screen')
  await page.screenshot({ path: `${out}/01-title-ko.png` })

  await page.click('#tHelp')
  await page.waitForSelector('#help', { state: 'visible' })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${out}/02-help.png` })
  await page.keyboard.press('Escape')
  await page.click('#helpClose')
  await page.waitForTimeout(300)

  const party = await reachShop(page)
  await page.waitForTimeout(1500)
  const choices = await ev(page, () => document.querySelectorAll('#sanctumChoices .sanctum-choice').length)
  if (choices !== 3) throw new Error(`expected 3 sanctum choices, got ${choices}`)
  if (!(await ev(page, () => document.querySelector('#btnEnter').disabled))) throw new Error('maze entry enabled before picking a blessing')
  await page.screenshot({ path: `${out}/03-draft-hired.png` })
  await page.click('#sanctumChoices .sanctum-choice >> nth=0')
  await page.waitForFunction(() => window.__labyrtene.Game.sanctumPicked != null, null, { timeout: 5000 })
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${out}/04-shop-sanctum.png` })
  console.log(`smoke: party ${JSON.stringify(party)}, sanctum blessing picked`)

  await page.click('#btnEnter')
  await page.waitForFunction(() => document.querySelector('#scMap.on'), null, { timeout: 8000 })
  await page.waitForTimeout(1500)
  const avail = await ev(page, () => [...document.querySelectorAll('#nodes .node.avail')].map(n => n.dataset.id))
  if (!avail.length) throw new Error('maze map shows no reachable nodes')
  await page.screenshot({ path: `${out}/05-map.png` })
  console.log(`smoke: map opened with ${avail.length} reachable nodes`)

  // Walk battle nodes until the first combat starts.
  let inCombat = false
  for (let step = 0; step < 6 && !inCombat; step += 1) {
    await ev(page, () => {
      const nodes = [...document.querySelectorAll('#nodes .node.avail')]
      const n = nodes.find(n => /t-(BATTLE|ELITE)/.test(n.className)) || nodes[0]
      if (n) n.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    await page.waitForTimeout(1600)
    if ((await onScreen(page)).includes('scCombat')) { inCombat = true; break }
    const modalOpen = await ev(page, () => getComputedStyle(document.querySelector('#mapModal')).display !== 'none')
    if (!modalOpen) continue
    const acts = await ev(page, () => [...document.querySelectorAll('#mapModalBody [data-act]:not([disabled])')].map(b => b.dataset.act))
    const pick = ['fight', 'open', 'go', 'rest', 'train', 'opt'].find(a => acts.includes(a)) ?? acts[0]
    if (!pick) throw new Error(`maze modal offers no action (acts ${JSON.stringify(acts)})`)
    if (step === 0) await page.screenshot({ path: `${out}/06-map-node.png` })
    await page.click(`#mapModalBody [data-act="${pick}"] >> nth=0`)
    await page.waitForTimeout(1500)
    for (let k = 0; k < 3; k += 1) {
      if ((await onScreen(page)).includes('scCombat')) break
      const open = await ev(page, () => getComputedStyle(document.querySelector('#mapModal')).display !== 'none')
      if (!open) break
      const more = await ev(page, () => [...document.querySelectorAll('#mapModalBody [data-act]:not([disabled])')].map(b => b.dataset.act))
      const next = ['relic', 'next', 'go', 'take'].find(a => more.includes(a))
      if (!next) break
      await page.click(`#mapModalBody [data-act="${next}"] >> nth=0`)
      await page.waitForTimeout(1600)
    }
  }
  if (!inCombat) throw new Error('walking the maze never started a combat')
  await page.waitForTimeout(2200)

  const combat = await ev(page, () => {
    const { Combat } = window.__labyrtene
    const hp = u => ({ [u.uid]: u.hp })
    return {
      allies: Combat.allies.length, enemies: Combat.enemies.length, hand: Combat.hand.length, phase: Combat.phase, turn: Combat.turn,
      hp: Object.assign({}, ...Combat.allies.map(hp), ...Combat.enemies.map(hp)),
    }
  })
  if ((await state(page)).state !== 'COMBAT') throw new Error('combat state not set')
  if (combat.allies !== 3 || combat.enemies < 1) throw new Error(`unexpected combat sides: ${combat.allies} vs ${combat.enemies}`)
  if (combat.hand < 6) throw new Error(`expected at least 6 skill cards, got ${combat.hand}`)
  if (combat.phase !== 'PLAYER') throw new Error(`combat did not start on the player turn (phase ${combat.phase})`)
  await page.screenshot({ path: `${out}/07-combat.png` })
  console.log(`smoke: combat ${combat.allies}v${combat.enemies}, hand ${combat.hand}, player turn ${combat.turn}`)

  // Resolve one full turn: enemies act, then control returns to the player.
  await page.click('#btnEndTurn')
  await page.waitForFunction(() => {
    const { Combat } = window.__labyrtene
    return Combat.phase === 'PLAYER' && Combat.turn > 1 && !Combat.busy
  }, null, { timeout: 60_000 })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${out}/08-combat-turn2.png` })
  const after = await ev(page, () => {
    const { Combat } = window.__labyrtene
    const hp = u => ({ [u.uid]: u.hp })
    return { turn: Combat.turn, hp: Object.assign({}, ...Combat.allies.map(hp), ...Combat.enemies.map(hp)), aliveEnemies: Combat.enemies.filter(e => e.hp > 0).length }
  })
  const changed = Object.keys(combat.hp).filter(id => after.hp[id] !== combat.hp[id])
  if (!changed.length) throw new Error('resolving a turn dealt no damage')
  console.log(`smoke: turn resolved — now turn ${after.turn}, ${changed.length} units took damage, ${after.aliveEnemies} enemies alive`)
  await kr.close()

  // ---------- English language switch ----------
  const en = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: 'ko-KR' })
  const enPage = await openGame(en, errors)
  await enPage.click('.cfgBtn >> nth=0')
  await enPage.waitForSelector('#cfgModal', { state: 'visible' })
  await enPage.waitForTimeout(300)
  await switchLanguage(enPage, 'en')
  const title = await ev(enPage, () => document.querySelector('#tStart').textContent)
  if (!/start/i.test(title)) throw new Error(`English title button not translated: ${title}`)
  await enPage.waitForTimeout(600)
  await enPage.screenshot({ path: `${out}/09-title-en.png` })
  console.log(`smoke: English switch ok — "${title.trim()}"`)
  await en.close()

  // ---------- Phone portrait / landscape (scaled 16:9 stage) ----------
  for (const [label, viewport] of [['portrait', { width: 390, height: 844 }], ['landscape', { width: 844, height: 390 }]]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'ko-KR' })
    const p = await openGame(ctx, errors)
    await assertStageFits(p, `phone-${label}`)
    await p.screenshot({ path: `${out}/${label === 'portrait' ? '10' : '11'}-phone-${label}.png` })
    await p.tap('#tStart')
    await p.waitForFunction(() => document.querySelector('#scDraft.on'), null, { timeout: 8000 })
    await assertStageFits(p, `phone-${label}-draft`)
    await p.tap('#btnHire')
    await p.waitForFunction(() => !document.querySelector('#btnGo').disabled, null, { timeout: 40_000 })
    await p.screenshot({ path: `${out}/${label === 'portrait' ? '12' : '13'}-phone-${label}-hired.png` })
    await ctx.close()
  }

  if (errors.length) throw new Error(`console errors:\n  ${errors.join('\n  ')}`)
  await browser.close()
  cleanup()
  console.log(`smoke: OK — screenshots in ${out}/`)
} catch (err) {
  await fail(err?.message ?? String(err))
}
