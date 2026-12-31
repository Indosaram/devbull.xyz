// Generates components/charts/svg-data.json.
//
// Design rules for every figure (they are inlined as raw SVG strings, not React):
//   - 720-unit viewBox, height per figure; never leave unused vertical space.
//   - currentColor for text and neutrals so dark mode works without a second set.
//   - One accent (#db2777). Value labels sit next to their marks, not in a legend,
//     except where a legend is genuinely shorter than 9 direct labels.
//   - Every figure has a Korean (`id`) and English (`idEn`) variant.
import { writeFileSync } from 'node:fs'

const ACCENT = '#c2410c'
const ACCENT_SOFT = '#fdba74'
const ACCENT_DEEP = '#7c2d12'
const TEAL = '#0d6e66'
const NEUTRAL = '#64748b'

const FONT = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif"

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const svg = (h, label, body) =>
  `<svg viewBox="0 0 720 ${h}" width="100%" role="img" aria-label="${esc(label)}" font-family="${FONT}">${body}</svg>`

const t = (x, y, str, o = {}) => {
  const { size = 12, weight = 400, anchor = 'start', fill = 'currentColor', opacity = 1 } = o
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${
    opacity === 1 ? '' : ` opacity="${opacity}"`
  }>${esc(str)}</text>`
}

const r = (x, y, w, h, o = {}) => {
  const { fill = ACCENT, opacity = 1, rx = 2 } = o
  return `<rect x="${round(x)}" y="${round(y)}" width="${round(Math.max(0, w))}" height="${round(
    h
  )}" rx="${rx}" fill="${fill}"${opacity === 1 ? '' : ` opacity="${opacity}"`}/>`
}

const ln = (x1, y1, x2, y2, o = {}) => {
  const { stroke = 'currentColor', width = 1, opacity = 1, dash = null } = o
  return `<line x1="${round(x1)}" y1="${round(y1)}" x2="${round(x2)}" y2="${round(
    y2
  )}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}"${
    dash ? ` stroke-dasharray="${dash}"` : ''
  }/>`
}

const dot = (cx, cy, rad, o = {}) => {
  const { fill = ACCENT, opacity = 1 } = o
  return `<circle cx="${round(cx)}" cy="${round(cy)}" r="${rad}" fill="${fill}"${
    opacity === 1 ? '' : ` opacity="${opacity}"`
  }/>`
}

const round = (n) => Math.round(n * 10) / 10

// ---------------------------------------------------------------- 1. cost
// One 100% stacked bar. The whole point is that the code segment is invisible,
// so the tail gets its own labelled row instead of an unreadable sliver.
function chartCost(L) {
  const H = 148
  const data = [
    { k: 'h', v: 74.7, fill: ACCENT, op: 1, inside: `${L.harnessShort} 74.7%` },
    { k: 's', v: 19.4, fill: '#64748b', op: 0.85, inside: '19.4%' },
    { k: 'o', v: 3.3, fill: NEUTRAL, op: 0.55 },
    { k: 'a', v: 1.4, fill: NEUTRAL, op: 0.4 },
    { k: 'c', v: 0.8, fill: ACCENT, op: 0.35 },
    { k: 'g', v: 0.5, fill: NEUTRAL, op: 0.25 },
  ]
  const total = data.reduce((s, d) => s + d.v, 0)
  const gap = 2
  const usable = 720 - gap * (data.length - 1)
  const scale = usable / total

  let x = 0
  let body = ''
  for (const [i, d] of data.entries()) {
    const w = d.v * scale
    body += r(x, 30, w, 46, { fill: d.fill, opacity: d.op, rx: 2 })
    if (d.k === 'h') body += t(x + 14, 60, d.inside, { size: 15, weight: 700, fill: '#fff' })
    if (d.k === 's')
      body += t(x + w - 10, 60, d.inside, { size: 13, weight: 700, fill: '#fff', anchor: 'end' })
    x += w + (i < data.length - 1 ? gap : 0)
  }

  const tail = [
    [L.toolOut, '3.3%'],
    [L.toolArgs, '1.4%'],
    [L.code, '0.8%'],
    [L.history, '0.5%'],
  ]
  tail.forEach(([name, val], i) => {
    const cx = i * 180
    body += r(cx, 96, 9, 9, {
      fill: i === 2 ? ACCENT : NEUTRAL,
      opacity: i === 2 ? 1 : 0.55,
      rx: 1,
    })
    body += t(cx + 15, 105, `${name} ${val}`, { size: 12, opacity: 0.85 })
  })
  body += t(0, 134, L.tailNote, { size: 11.5, opacity: 0.55 })
  return svg(H, L.costAria, body)
}

// ----------------------------------------------------------- 2. per-turn
// The point is accumulation, not proportion (chart 1 already covers proportion).
// Over 20 turns the harness charge climbs linearly to 1,494 while code stays
// at 0.8. Plotting the cumulative sum makes that divergence the shape.
function chartPerTurn(L) {
  const H = 210
  const x0 = 64
  const x1 = 676
  const yBase = 158
  const yTop = 44
  const perTurnHarness = 74.7
  const perTurnCode = 0.8
  const maxY = perTurnHarness * 20
  const px = (turn) => x0 + ((turn - 1) / 19) * (x1 - x0)
  const py = (v) => yBase - (v / maxY) * (yBase - yTop)

  let body = t(0, 16, L.perTurnTitle, { size: 14, weight: 700 })
  body += t(0, 32, L.perTurnNote, { size: 11.5, opacity: 0.55 })

  for (const turn of [1, 5, 10, 15, 20]) {
    body += ln(px(turn), yTop - 6, px(turn), yBase, { opacity: 0.1 })
    body += t(px(turn), yBase + 18, String(turn), { size: 11, anchor: 'middle', opacity: 0.5 })
  }

  body += ln(x0, yBase + 0.5, x1, yBase + 0.5, { opacity: 0.35 })

  const harnessPts = Array.from(
    { length: 20 },
    (_, i) => `${round(px(i + 1))},${round(py(perTurnHarness * (i + 1)))}`
  )
  const codePts = Array.from(
    { length: 20 },
    (_, i) => `${round(px(i + 1))},${round(py(perTurnCode))}`
  )

  body += `<path d="M ${round(px(1))},${yBase} L ${harnessPts.join(' L ')} L ${round(px(20))},${yBase} Z" fill="${ACCENT}" opacity="0.14"/>`
  body += `<polyline points="${harnessPts.join(' ')}" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>`
  body += `<polyline points="${codePts.join(' ')}" fill="none" stroke="currentColor" stroke-width="2" opacity="0.55"/>`

  body += dot(px(20), py(maxY), 4, { fill: ACCENT })
  body += t(px(20) - 10, py(maxY) - 8, '1,494', {
    size: 13,
    weight: 700,
    anchor: 'end',
    fill: ACCENT,
  })
  body += t(px(20) - 10, py(maxY) + 10, L.harnessCum, { size: 11.5, anchor: 'end', opacity: 0.75 })

  body += dot(px(20), py(perTurnCode), 3.5, { fill: 'currentColor', opacity: 0.7 })
  body += t(px(9), py(perTurnCode) - 10, L.codeCum, { size: 11.5, opacity: 0.7 })

  body += t(720, yBase + 18, L.turnAxis, { size: 11, anchor: 'end', opacity: 0.5 })
  body += t(0, 200, L.perTurnFootnote, { size: 11, opacity: 0.5 })
  return svg(H, L.perTurnAria, body)
}

// -------------------------------------------------------------- 3. turns
function chartTurns(L) {
  const H = 238
  const x = (turn) => 90 + (turn - 6) * 100
  let body = ''

  for (let turn = 6; turn <= 12; turn++) {
    body += ln(x(turn), 30, x(turn), 122, { opacity: 0.16 })
    body += t(x(turn), 22, String(turn), { size: 11, anchor: 'middle', opacity: 0.5 })
  }

  const rows = [
    { label: L.repo7, y: 54, vals: [7, 9, 11, 11], mean: 9.5, fill: NEUTRAL, op: 0.75 },
    { label: L.repo202, y: 100, vals: [10, 10, 11, 11], mean: 10.5, fill: ACCENT, op: 0.95 },
  ]

  for (const row of rows) {
    body += t(0, row.y + 4, row.label, { size: 12, opacity: 0.75 })
    const seen = {}
    for (const v of row.vals) {
      seen[v] = (seen[v] || 0) + 1
      const stack = seen[v] - 1
      body += dot(x(v), row.y - stack * 13, 6.5, { fill: row.fill, opacity: row.op })
    }
    const mx = x(row.mean)
    body += `<path d="M ${round(mx)} ${row.y - 6} L ${round(mx + 6)} ${row.y} L ${round(
      mx
    )} ${row.y + 6} L ${round(mx - 6)} ${row.y} Z" fill="currentColor" opacity="0.85"/>`
    body += t(mx, row.y - 14, L.mean + ' ' + row.mean.toFixed(1), {
      size: 11.5,
      weight: 700,
      anchor: 'middle',
      opacity: 0.85,
    })
  }

  // difference scale: label the interval ends with the real bounds, because
  // "includes zero" is the whole claim and -2/+4 are not the numbers.
  const dScale = (d) => 360 + d * 60
  body += t(0, 168, L.diffLabel, { size: 12, weight: 700, opacity: 0.85 })
  body += ln(dScale(-2), 180, dScale(4), 180, { opacity: 0.25, width: 5 })
  body += ln(dScale(-1.92), 171, dScale(-1.92), 189, { opacity: 0.7, width: 1.5 })
  body += ln(dScale(3.92), 171, dScale(3.92), 189, { opacity: 0.7, width: 1.5 })
  body += ln(dScale(0), 170, dScale(0), 191, { opacity: 0.5 })
  body += dot(dScale(1), 180, 5.5, { fill: ACCENT })
  body += t(dScale(1), 204, '+1.0', { size: 11.5, weight: 700, anchor: 'middle', fill: ACCENT })
  body += t(dScale(1), 218, L.observed, { size: 10.5, anchor: 'middle', opacity: 0.5 })
  body += t(dScale(-1.92) - 6, 204, '-1.92', { size: 11, anchor: 'end', opacity: 0.6 })
  body += t(dScale(3.92) + 6, 204, '+3.92', { size: 11, opacity: 0.6 })
  body += t(dScale(0), 218, '0', { size: 10.5, anchor: 'middle', opacity: 0.5 })
  body += t(720, 168, L.ciLabel, { size: 11, anchor: 'end', opacity: 0.6 })
  return svg(H, L.turnsAria, body)
}

// -------------------------------------------------------------- 4. cache
// Eight runs crammed into a 9-point band cannot be a dot plot: the labels
// collide. One bar with the observed range as a band reads faster anyway,
// because the claim is "about half", not "here are eight numbers".
function chartCache(L) {
  const H = 170
  const x = (v) => (v / 100) * 720
  const lo = 50.6
  const hi = 59.7
  const agg = 54.5
  let body = ''

  body += r(0, 40, 720, 52, { fill: 'currentColor', opacity: 0.12, rx: 2 })
  body += r(x(agg), 40, x(hi) - x(agg), 52, { fill: ACCENT, opacity: 0.2 })
  body += r(0, 40, x(agg), 52, { fill: ACCENT, opacity: 0.9, rx: 2 })

  body += t(x(agg) - 12, 73, agg + '%', { size: 17, weight: 700, anchor: 'end', fill: '#fff' })
  body += t((x(hi) + 720) / 2, 73, L.cacheRest, { size: 12.5, anchor: 'middle', opacity: 0.75 })

  body += ln(x(lo), 34, x(lo), 100, { opacity: 0.55 })
  body += ln(x(hi), 34, x(hi), 100, { opacity: 0.55 })
  body += t(x(lo), 26, lo + '%', { size: 11, anchor: 'middle', opacity: 0.7 })
  body += t(x(hi), 26, hi + '%', { size: 11, anchor: 'middle', opacity: 0.7 })
  body += t(x(agg), 120, L.cacheRange, { size: 11.5, anchor: 'middle', opacity: 0.6 })

  for (const v of [0, 25, 50, 75, 100]) {
    body += t(x(v), 158, v + '%', {
      size: 11,
      anchor: v === 0 ? 'start' : v === 100 ? 'end' : 'middle',
      opacity: 0.4,
    })
  }
  return svg(H, L.cacheAria, body)
}

// ------------------------------------------------------------ 5. paradox
function chartParadox(L) {
  const H = 170
  const zero = 300
  const per = 5.2
  const y = 58
  const h = 42
  let body = ''

  body += t(zero - 17 * per - 12, y - 12, L.tokens, {
    size: 12,
    weight: 700,
    anchor: 'end',
    opacity: 0.85,
  })
  body += t(zero + 67 * per + 12, y - 12, L.cost, { size: 12, weight: 700, opacity: 0.85 })

  body += r(zero - 17 * per, y, 17 * per, h, { fill: NEUTRAL, opacity: 0.5, rx: 2 })
  body += t(zero - 8, y + h / 2 + 5, '-17%', {
    size: 15,
    weight: 700,
    anchor: 'end',
    opacity: 0.85,
  })
  body += r(zero, y, 67 * per, h, { fill: ACCENT, opacity: 0.92, rx: 2 })
  body += t(zero + 8, y + h / 2 + 5, '+67%', { size: 15, weight: 700, fill: '#fff' })

  body += ln(zero, y - 8, zero, y + h + 10, { opacity: 0.4, width: 1.5 })
  body += t(zero, y + h + 30, '0', { size: 11, anchor: 'middle', opacity: 0.5 })
  body += t(0, 152, L.paradoxNote, { size: 12, opacity: 0.6 })
  return svg(H, L.paradoxAria, body)
}

// ---------------------------------------------------------------- 6. lang
function chartLang(L) {
  const H = 116
  let body = ''
  body += r(0, 22, 115.2, 50, { fill: ACCENT, opacity: 0.92, rx: 2 })
  body += r(115.2, 22, 604.8, 50, { fill: NEUTRAL, opacity: 0.3, rx: 2 })
  body += t(57.6, 54, '16%', { size: 15, weight: 700, anchor: 'middle', fill: '#fff' })
  body += t(417.6, 55, '84%', { size: 16, weight: 700, anchor: 'middle', opacity: 0.85 })
  body += t(0, 94, L.langLabel, { size: 12, weight: 700, fill: ACCENT })
  body += t(720, 94, L.otherLabel, { size: 12, anchor: 'end', opacity: 0.65 })
  return svg(H, L.langAria, body)
}

// ------------------------------------------------------------ 7. langmult
function chartLangmult(L) {
  const H = 320
  const x = (v) => 72 + v * 362
  const models = [
    { key: 'gemma', name: 'Gemma', fill: ACCENT_SOFT, op: 1 },
    { key: 'qwen', name: 'Qwen', fill: ACCENT, op: 1 },
    { key: 'glm', name: 'GLM', fill: ACCENT_DEEP, op: 1 },
  ]
  const groups = [
    { name: 'Java', vals: [0.85, 1.21, 1.34], ns: [false, false, false] },
    { name: 'Rust', vals: [1.07, 1.2, 1.57], ns: [true, false, false] },
    { name: 'OCaml', vals: [1.44, 1.69, 1.54], ns: [false, false, false] },
  ]
  let body = ''

  models.forEach((m, i) => {
    const lx = i * 150
    body += r(lx, 10, 10, 10, { fill: m.fill, opacity: m.op, rx: 2 })
    body += t(lx + 16, 19, m.name, { size: 12, opacity: 0.85 })
  })

  body += ln(x(1), 36, x(1), 286, { stroke: ACCENT, opacity: 0.5, dash: '4 4', width: 1.5 })
  body += t(x(1), 32, 'Python 1.00×', { size: 11, anchor: 'middle', opacity: 0.75, fill: ACCENT })

  groups.forEach((g, gi) => {
    const top = 48 + gi * 84
    body += t(0, top + 32, g.name, { size: 13, weight: 700 })
    g.vals.forEach((v, i) => {
      const by = top + i * 26
      body += r(72, by, x(v) - 72, 20, { fill: models[i].fill, opacity: models[i].op, rx: 2 })
      body += t(x(v) + 8, by + 15, v.toFixed(2) + '×' + (g.ns[i] ? ' ' + L.ns : ''), {
        size: 11.5,
        weight: 600,
        opacity: 0.9,
      })
    })
  })

  body += t(0, 314, L.langmultNote, { size: 11, opacity: 0.55 })
  return svg(H, L.langmultAria, body)
}

// ------------------------------------------------------------------ copy
const KO = {
  harnessShort: '하네스',
  toolOut: '툴 출력',
  toolArgs: '툴 인자',
  code: '코드',
  history: '대화',
  tailNote: '나머지 네 항목을 전부 합쳐도 6.0%입니다. 막대 폭은 비용 비중에 비례합니다.',
  costAria:
    '에이전트 청구서 구성: 하네스 74.7퍼센트, 숨은 사고 19.4퍼센트, 툴 출력 3.3퍼센트, 툴 인자 1.4퍼센트, 코드 0.8퍼센트, 대화 0.5퍼센트',
  perTurnTitle: '같은 프롬프트가 턴마다 다시 올라간다',
  turnAxis: '턴',
  perTurnNote: '턴을 거듭할수록 누적 청구액이 벌어집니다. 같은 프롬프트가 매 턴 다시 청구되니까요.',
  harnessCum: '하네스 누적',
  codeCum: '코드 누적 0.8%',
  perTurnFootnote: '한 턴 청구액을 1로 놓고 20턴까지 누적한 값. 단위: 턴당 비용의 배수.',
  perTurnAria: '20턴 누적 청구액. 하네스는 매 턴 반복되어 1,494까지 오르고, 코드는 0.8에 머문다',
  repo7: '7파일',
  repo202: '202파일',
  mean: '평균',
  diffLabel: '차이 (202 − 7)',
  observed: '관측값',
  noDiff: '차이 없음',
  ciLabel: '95% 신뢰구간',
  turnsAria:
    '순차 실행 8회의 턴 수 분포. 7파일 7~11턴 평균 9.5, 202파일 10~11턴 평균 10.5, 차이의 95퍼센트 신뢰구간이 0을 포함한다',
  total: '전체',
  cacheRange: '관측 범위 50.6~59.7% (8회)',
  cacheRest: '나머지 45.5%',
  cacheNote: '점 하나가 실행 1회입니다. 점선은 8회 합계 54.5%.',
  cacheAria: '청구 토큰 중 캐시 읽기 비중 54.5퍼센트. 8회 실행의 범위는 50.6에서 59.7퍼센트',
  tokens: '입력 토큰',
  cost: '세션 비용',
  paradoxNote: '입력 토큰은 17% 줄었는데 세션 비용은 67% 늘었습니다.',
  paradoxAria: '입력 토큰 17퍼센트 감소, 세션 비용 67퍼센트 증가',
  langLabel: '← 언어 16%',
  otherLabel: '모델 · 과제 · 프롬프트 84% →',
  langAria: '언어가 설명하는 성능 분산은 16퍼센트, 나머지 84퍼센트는 모델과 과제와 프롬프트',
  ns: 'n.s.',
  langmultNote: 'OCaml은 세 모델 모두 p<0.001. Python 대비 토큰 배수, 2,000 궤적.',
  langmultAria:
    'Python 대비 토큰 배수. Java 0.85에서 1.34, Rust 1.07에서 1.57, OCaml 1.44에서 1.69',
}

const EN = {
  harnessShort: 'Harness',
  toolOut: 'Tool output',
  toolArgs: 'Tool args',
  code: 'Code',
  history: 'History',
  tailNote: 'All four together are 6.0% of the bill. Bar widths are proportional to cost share.',
  costAria:
    'Agent bill composition: harness 74.7 percent, hidden thinking 19.4, tool output 3.3, tool args 1.4, code 0.8, history 0.5',
  perTurnTitle: 'The same prompt is billed again every turn',
  turnAxis: 'turn',
  perTurnNote:
    'The gap widens with every turn, because the same prompt is charged again each time.',
  harnessCum: 'harness, cumulative',
  codeCum: 'code, still 0.8% after 20 turns',
  perTurnFootnote: 'Cumulative bill out to 20 turns, with one turn normalized to 1.',
  perTurnAria:
    'Cumulative bill over 20 turns: the harness repeats every turn and climbs to 1,494 while code stays at 0.8',
  repo7: '7 files',
  repo202: '202 files',
  mean: 'mean',
  diffLabel: 'Difference (202 − 7)',
  observed: 'observed',
  noDiff: 'no difference',
  ciLabel: '95% CI',
  turnsAria:
    'Turn-count distribution over 8 sequential runs. 7 files 7-11 turns, mean 9.5; 202 files 10-11 turns, mean 10.5; the 95 percent confidence interval includes zero',
  total: 'Total',
  cacheRange: 'Observed range 50.6–59.7% over 8 runs',
  cacheRest: 'the other 45.5%',
  cacheNote: 'One dot per run. The dashed line is the 8-run total, 54.5%.',
  cacheAria:
    'Cache reads are 54.5 percent of billed tokens, ranging from 50.6 to 59.7 percent over 8 runs',
  tokens: 'Input tokens',
  cost: 'Session cost',
  paradoxNote: 'Input tokens fell 17%. The session bill rose 67%.',
  paradoxAria: 'Input tokens down 17 percent, session cost up 67 percent',
  langLabel: '← language 16%',
  otherLabel: 'model · task · prompt 84% →',
  langAria:
    'Language explains 16 percent of performance variance; 84 percent is model, task and prompt',
  ns: 'n.s.',
  langmultNote:
    'OCaml is p<0.001 on all three models. Token multiplier vs Python, 2,000 trajectories.',
  langmultAria:
    'Token multiplier vs Python. Java 0.85 to 1.34, Rust 1.07 to 1.57, OCaml 1.44 to 1.69',
}

// ----------------------------------------------------------- 8. logxideOverview
// Sink-verified LogXide v0.4.0 vs Python stdlib on CPython 3.15.2t (records/sec).
function chartLogxideOverview() {
  const H = 248
  const rows = [
    {
      label: '1T Literal msg',
      sub: 'logger.info("hello")',
      lx: 1522046,
      std: 126431,
      mult: '12.0x',
      color: ACCENT,
    },
    {
      label: '1T %-formatted',
      sub: 'user %s action %s id=%d',
      lx: 1061905,
      std: 119890,
      mult: '8.9x',
      color: ACCENT,
    },
    {
      label: '2T Free-Threaded',
      sub: '3.15.2t No-GIL · 2 FileHandlers',
      lx: 1374814,
      std: 163538,
      mult: '8.4x',
      color: TEAL,
    },
  ]
  const x0 = 206
  const maxW = 398
  const maxVal = 1600000
  let body = ''
  body += t(
    0,
    18,
    'LogXide v0.4.0 vs Python stdlib — CPython 3.15.2t (sink-verified median, rec/s)',
    {
      size: 13,
      weight: 700,
    }
  )
  rows.forEach((row, i) => {
    const y = 46 + i * 62
    const wLx = (row.lx / maxVal) * maxW
    const wStd = (row.std / maxVal) * maxW
    body += t(0, y + 14, row.label, { size: 12.5, weight: 700 })
    body += t(0, y + 31, row.sub, { size: 10.5, opacity: 0.65 })
    body += r(x0, y + 2, wLx, 18, { fill: row.color, rx: 2 })
    body += t(x0 + wLx + 8, y + 15, `${(row.lx / 1e6).toFixed(2)}M/s  (${row.mult})`, {
      size: 12,
      weight: 700,
      fill: row.color,
    })
    body += r(x0, y + 24, wStd, 14, { fill: NEUTRAL, opacity: 0.45, rx: 2 })
    body += t(x0 + wStd + 8, y + 35, `stdlib ${Math.round(row.std / 1000)}K/s`, {
      size: 11,
      opacity: 0.72,
    })
  })
  body += ln(x0, 38, x0, 222, { opacity: 0.2 })
  body += t(
    0,
    240,
    '80,000 sink-verified records/run · 5-run median after warmup · 2-core Xeon Platinum 8481C · LTO fat',
    { size: 10.5, opacity: 0.6 }
  )
  return svg(
    H,
    'LogXide v0.4.0 vs Python stdlib throughput on CPython 3.15.2t: 1.52M vs 126K literal, 1.06M vs 120K 1T percent-args, 1.37M vs 164K 2T free-threaded',
    body
  )
}

// ----------------------------------------------------------- 9. logxide315t
// Before vs After P1-3 (pure-Rust %-formatting) on 2-thread independent FileHandlers.
function chartLogxide315t() {
  const H = 264
  const groups = [
    {
      runtime: 'CPython 3.12.16 (GIL)',
      before: 276727,
      after: 495809,
      std: 89436,
      gain: '+79.2%',
      barColor: ACCENT,
    },
    {
      runtime: 'CPython 3.15.2 (GIL)',
      runtimeSub: 'standard GIL build',
      before: 243455,
      after: 516314,
      std: 98336,
      gain: '+112.1%',
      barColor: ACCENT,
    },
    {
      runtime: 'CPython 3.15.2t (No-GIL)',
      runtimeSub: 'free-threaded · gil_used = false',
      before: 516792,
      after: 1374814,
      std: 163538,
      gain: '+166.0% · 8.41x stdlib',
      barColor: TEAL,
    },
  ]
  const x0 = 204
  const maxW = 365
  const maxVal = 1450000
  let body = ''
  body += t(
    0,
    18,
    '2-Thread %-Formatted FileHandler Throughput — Before vs After Killing Python str.__mod__ Re-entry',
    { size: 12.5, weight: 700 }
  )
  groups.forEach((g, i) => {
    const y = 44 + i * 68
    const wAfter = (g.after / maxVal) * maxW
    const wBefore = (g.before / maxVal) * maxW
    const wStd = (g.std / maxVal) * maxW
    body += t(0, y + 15, g.runtime, { size: 12, weight: 700 })
    if (g.runtimeSub) body += t(0, y + 31, g.runtimeSub, { size: 10.5, opacity: 0.65 })
    // After P1-3
    body += r(x0, y + 2, wAfter, 16, { fill: g.barColor, rx: 2 })
    body += t(x0 + wAfter + 8, y + 14, `v0.4.0  ${g.after.toLocaleString('en-US')}/s (${g.gain})`, {
      size: 11.5,
      weight: 700,
      fill: g.barColor,
    })
    // Before P1-3 (v0.3 / str.__mod__)
    body += r(x0, y + 21, wBefore, 13, { fill: NEUTRAL, opacity: 0.65, rx: 2 })
    body += t(x0 + wBefore + 8, y + 31, `str.__mod__  ${Math.round(g.before / 1000)}K/s`, {
      size: 10.5,
      opacity: 0.78,
    })
    // stdlib
    body += r(x0, y + 37, wStd, 10, { fill: NEUTRAL, opacity: 0.3, rx: 2 })
    body += t(x0 + wStd + 8, y + 46, `stdlib ${Math.round(g.std / 1000)}K/s`, {
      size: 10,
      opacity: 0.6,
    })
  })
  body += ln(x0, 38, x0, 238, { opacity: 0.2 })
  body += t(
    0,
    256,
    '2 concurrent Python threads -> independent FileHandlers · 80,000 sink-verified records · 5-run median',
    { size: 10.5, opacity: 0.6 }
  )
  return svg(
    H,
    '2-thread percent-formatted FileHandler throughput before and after P1-3 pure-Rust formatting: CPython 3.15.2t jumps from 516,792 to 1,374,814 records per second (+166 percent, 8.41x stdlib)',
    body
  )
}

// ----------------------------------------------------------- 10. logxidePipeline
// Hot-path execution flow: v0.3 str.__mod__ re-entry vs v0.4.0 pure-Rust FMT_SCRATCH.
function chartLogxidePipeline() {
  const H = 196
  let body = ''
  body += t(0, 18, 'Hot-Path Architecture: Eliminating CPython Re-entry in LogXide v0.4.0', {
    size: 12.5,
    weight: 700,
  })

  // Row 1: Old path
  body += t(0, 48, 'Before (str.__mod__ re-entry — stalls at 517K rec/s on 2T 3.15t)', {
    size: 11,
    weight: 600,
    opacity: 0.75,
  })
  const row1 = [
    [0, 148, 'logger.info(msg, a, b)', NEUTRAL, 0.18],
    [168, 152, 'PyCell borrow + serde', NEUTRAL, 0.18],
    [340, 198, 'Python::attach + str.__mod__', ACCENT, 0.22],
    [558, 162, 'BufWriter File Sink', NEUTRAL, 0.18],
  ]
  row1.forEach(([x, w, label, col, op], idx) => {
    body += r(x, 58, w, 34, { fill: col, opacity: op, rx: 4 })
    body += t(x + w / 2, 79, label, {
      size: 11,
      weight: idx === 2 ? 700 : 500,
      anchor: 'middle',
      fill: idx === 2 ? ACCENT : 'currentColor',
    })
    if (idx < row1.length - 1) {
      body += ln(x + w + 3, 75, x + w + 17, 75, { opacity: 0.45, width: 1.5 })
    }
  })

  // Row 2: v0.4.0 path
  body += t(
    0,
    118,
    'v0.4.0 Pure-Rust Fast Path (0 GIL / CPython re-entries — 1,374,814 rec/s on 2T 3.15t)',
    {
      size: 11,
      weight: 700,
      fill: TEAL,
    }
  )
  const row2 = [
    [0, 162, '#[pyclass(frozen)] + AtomicU8', TEAL, 0.18],
    [182, 174, 'serde Value / frozendict', TEAL, 0.18],
    [376, 186, 'FMT_SCRATCH + itoa (%s/%d)', TEAL, 0.26],
    [582, 138, 'Native Rust Sink', TEAL, 0.18],
  ]
  row2.forEach(([x, w, label, col, op], idx) => {
    body += r(x, 128, w, 36, { fill: col, opacity: op, rx: 4 })
    body += t(x + w / 2, 150, label, {
      size: 11,
      weight: 700,
      anchor: 'middle',
      fill: idx === 2 ? TEAL : 'currentColor',
    })
    if (idx < row2.length - 1) {
      body += ln(x + w + 3, 146, x + w + 17, 146, { stroke: TEAL, opacity: 0.7, width: 1.5 })
    }
  })
  body += t(
    0,
    185,
    'Fallback contract: unsupported %r / float / custom __str__ truncates FMT_SCRATCH and delegates to Python str.__mod__.',
    { size: 10.5, opacity: 0.65 }
  )
  return svg(
    H,
    'Architecture comparison showing LogXide v0.4.0 replacing Python::attach and str.__mod__ re-entry with frozen pyclass, AtomicU8 level check, and thread-local FMT_SCRATCH + itoa formatting',
    body
  )
}

// ----------------------------------------------------------- 11. ferryxCiJourney
// Linux 8-shard integration wall time across optimization waves (seconds, warm cache).
function chartFerryxCiJourney() {
  const H = 294
  const rows = [
    {
      label: 'Baseline (pre-opt)',
      sub: 'Previous origin/main',
      val: 1344,
      text: '1,344s (22m 24s)',
      fill: NEUTRAL,
      op: 0.55,
      textFill: 'currentColor',
    },
    {
      label: 'Step 1 · Relay split',
      sub: 'relay_two_node sharded',
      val: 1133,
      text: '1,133s (-15.7%)',
      fill: NEUTRAL,
      op: 0.72,
      textFill: 'currentColor',
    },
    {
      label: 'Wave 1 · Cache & 4 cores',
      sub: 'Skip SDK/UI + rust-cache',
      val: 461,
      text: '461s (7m 41s · -65.7%)',
      fill: ACCENT,
      op: 0.9,
      textFill: 'var(--accent-primary, #b43a0c)',
    },
    {
      label: 'Wave 2 · Bottlenecks',
      sub: 'standalone_poc + cache split',
      val: 309,
      text: '309s (5m 09s · -77.0%)',
      fill: ACCENT,
      op: 1,
      textFill: 'var(--accent-primary, #b43a0c)',
    },
    {
      label: 'Wave 3 · GHCR container',
      sub: 'OCI zstd image (final)',
      val: 278,
      text: '278s (4m 38s · 4.83×)',
      fill: TEAL,
      op: 1,
      textFill: 'var(--accent-secondary, #0d6e66)',
    },
  ]
  const x0 = 198
  const maxW = 342
  const maxVal = 1350
  let body = ''
  body += t(0, 18, 'Linux 8-Shard Integration Wall Time: Baseline to Wave 3 (541 Pass / 0 Fail)', {
    size: 13,
    weight: 700,
  })
  rows.forEach((row, i) => {
    const y = 42 + i * 46
    const w = (row.val / maxVal) * maxW
    body += t(0, y + 14, row.label, { size: 12, weight: 700 })
    body += t(0, y + 29, row.sub, { size: 10.5, opacity: 0.65 })
    body += r(x0, y + 4, w, 22, { fill: row.fill, opacity: row.op, rx: 2 })
    body += t(x0 + w + 8, y + 19, row.text, {
      size: 11.5,
      weight: 700,
      fill: row.textFill,
    })
  })
  body += ln(x0, 36, x0, 266, { opacity: 0.2 })
  body += t(
    0,
    286,
    'Free GitHub Actions ubuntu-24.04 × 8 shards · warm cache · Wave 2–3 R2 sccache 100.0% hit rate',
    { size: 10.5, opacity: 0.6 }
  )
  return svg(
    H,
    'Linux 8-shard integration wall time across optimization waves: 1,344s baseline down to 1,133s, 461s in Wave 1, 309s in Wave 2, and 278s in Wave 3 with the GHCR zstd container (-79.3 percent, 4.83x speedup)',
    body
  )
}

// ----------------------------------------------------------- 12. ferryxCiArch
// Two-track zero-cost CI architecture (Linux 8-shard container fleet + macOS cross-build fleet).
function chartFerryxCiArch() {
  const H = 228
  let body = ''
  body += t(0, 18, '$0 Distributed CI Architecture (Linux 8-Shard Container + macOS Cross Fleet)', {
    size: 13,
    weight: 700,
  })

  // Track 1: Linux
  body += t(0, 46, 'Linux Track · 32 vCPU / 128 GB ($0) · Wall 278s (4m 38s)', {
    size: 11,
    weight: 700,
    fill: 'var(--accent-secondary, #0d6e66)',
  })
  const row1 = [
    [0, 162, 'GHCR zstd Image', '1,033 MB · apt 0s', TEAL, 0.16, false],
    [182, 178, 'ubuntu-24.04 × 8 Shards', 'Single integration bin', TEAL, 0.16, false],
    [380, 186, 'R2 sccache + rust-cache', '100% hit · ctr-* keys', TEAL, 0.24, true],
    [586, 134, '541 PASS · 0 Fail', 'Slowest job 241.3s', TEAL, 0.18, true],
  ]
  row1.forEach(([x, w, title, sub, col, op, em], idx) => {
    body += r(x, 56, w, 46, { fill: col, opacity: op, rx: 4 })
    body += t(x + w / 2, 75, title, {
      size: 11,
      weight: 700,
      anchor: 'middle',
      fill: em ? 'var(--accent-secondary, #0d6e66)' : 'currentColor',
    })
    body += t(x + w / 2, 91, sub, {
      size: 10,
      anchor: 'middle',
      opacity: 0.72,
    })
    if (idx < row1.length - 1) {
      body += ln(x + w + 3, 79, x + w + 17, 79, { stroke: TEAL, opacity: 0.65, width: 1.5 })
    }
  })

  // Track 2: macOS
  body += t(
    0,
    130,
    'macOS Track · ARM64 Cross-Build + Execution-Only Fleet ($0) · 6m 10s Mac Time',
    {
      size: 11,
      weight: 700,
      fill: 'var(--accent-primary, #b43a0c)',
    }
  )
  const row2 = [
    [0, 182, 'ubuntu-24.04-arm (1×)', 'mount --bind + work-dir', ACCENT, 0.16, false],
    [202, 156, 'R2 Bundle (fleet.tgz)', 'Single cargo pass', ACCENT, 0.16, false],
    [378, 188, 'macos-26 × 2–3 Runners', 'Execute only (no build)', ACCENT, 0.22, true],
    [586, 134, '6m 10s Mac Time', '~3h → -96.6%', ACCENT, 0.18, true],
  ]
  row2.forEach(([x, w, title, sub, col, op, em], idx) => {
    body += r(x, 140, w, 46, { fill: col, opacity: op, rx: 4 })
    body += t(x + w / 2, 159, title, {
      size: 11,
      weight: 700,
      anchor: 'middle',
      fill: em ? 'var(--accent-primary, #b43a0c)' : 'currentColor',
    })
    body += t(x + w / 2, 175, sub, {
      size: 10,
      anchor: 'middle',
      opacity: 0.72,
    })
    if (idx < row2.length - 1) {
      body += ln(x + w + 3, 163, x + w + 17, 163, { stroke: ACCENT, opacity: 0.65, width: 1.5 })
    }
  })

  body += t(
    0,
    214,
    'Shared base: 75-crate root workspace · 95→1 integration binary · clang + mold · CGU=256 · R2 sccache 0.21.0',
    { size: 10.5, opacity: 0.62 }
  )
  return svg(
    H,
    'Zero-cost distributed CI architecture: Linux track runs 8 GHCR zstd containers with R2 sccache and rust-cache for 541 passing tests in 278s; macOS track cross-compiles once on ubuntu-24.04-arm and ships a bundle to macos-26 runners for 6m 10s total Mac runner occupancy',
    body
  )
}

// ----------------------------------------------------------- 13. ferryxMacosPivot
// macOS CI 3-way comparison: direct macos-15 vs AWS KVM Spot vs Linux ARM64 cross -> macos-26.
function chartFerryxMacosPivot() {
  const H = 228
  const rows = [
    {
      label: 'Direct macos-15 builds',
      sub: '9 Macs compile & test',
      mins: 180,
      valText: '~180 min (~3h · 5-Mac cap)',
      fill: NEUTRAL,
      op: 0.55,
      textFill: 'currentColor',
    },
    {
      label: 'AWS KVM virtual Mac',
      sub: 'm7g.metal Spot (dropped)',
      mins: 37,
      valText: '~37 min (paid · GUI/clip fail)',
      fill: ACCENT,
      op: 0.72,
      textFill: 'var(--accent-primary, #b43a0c)',
    },
    {
      label: 'ARM64 cross → macos-26',
      sub: '1 Linux build + Mac exec',
      mins: 6.2,
      valText: '6m 10s ($0 · -96.6% · 0 fail)',
      fill: TEAL,
      op: 1,
      textFill: 'var(--accent-secondary, #0d6e66)',
    },
  ]
  const x0 = 198
  const maxW = 280
  const maxVal = 185
  let body = ''
  body += t(0, 18, 'Total macOS Runner Occupancy by CI Architecture (Measured)', {
    size: 13,
    weight: 700,
  })
  rows.forEach((row, i) => {
    const y = 44 + i * 48
    const w = Math.max(8, (row.mins / maxVal) * maxW)
    body += t(0, y + 14, row.label, { size: 12, weight: 700 })
    body += t(0, y + 29, row.sub, { size: 10.5, opacity: 0.65 })
    body += r(x0, y + 4, w, 22, { fill: row.fill, opacity: row.op, rx: 2 })
    body += t(x0 + w + 8, y + 19, row.valText, {
      size: 11.5,
      weight: 700,
      fill: row.textFill,
    })
  })
  body += ln(x0, 38, x0, 182, { opacity: 0.2 })
  body += r(0, 194, 720, 28, { fill: NEUTRAL, opacity: 0.1, rx: 4 })
  body += t(
    12,
    212,
    'Inflection point: pinning macos-cross-action work-dir lifted R2 sccache from 0% → 99.93% · AWS deleted ($0)',
    { size: 11, weight: 600, opacity: 0.85 }
  )
  return svg(
    H,
    'macOS runner occupancy comparison: direct macos-15 builds took roughly 180 minutes, AWS m7g.metal Spot virtual Mac took 37 minutes with GUI failures, and free Linux ARM64 cross-compilation feeding macos-26 execution runners cut Mac occupancy to 6 minutes 10 seconds with zero failures',
    body
  )
}

// ----------------------------------------------------------- 14. ferryxShardBalance
// Per-shard cmd_seconds: Wave 1 (fleet-my7a5u75, 141..254s) vs Wave 3 (fleet-my7zt9hm, 102..132s).
function chartFerryxShardBalance() {
  const shards = [
    { id: 'itest-0', w1: 220, w3: 128 },
    { id: 'itest-1', w1: 163, w3: 132 },
    { id: 'itest-2', w1: 187, w3: 124 },
    { id: 'itest-3', w1: 176, w3: 102 },
    { id: 'itest-4', w1: 159, w3: 111 },
    { id: 'itest-5', w1: 141, w3: 125 },
    { id: 'itest-6', w1: 165, w3: 131 },
    { id: 'itest-7', w1: 254, w3: 123 },
  ]
  const x0 = 64
  const maxW = 456
  const maxVal = 270
  const xOf = (v) => x0 + (v / maxVal) * maxW
  const H = 320
  let body = ''
  body += t(0, 18, 'Per-Shard cmd_seconds: Wave 1 (141–254s) vs Wave 3 (102–132s)', {
    size: 13,
    weight: 700,
  })
  // Legend
  body += r(0, 30, 10, 10, { fill: NEUTRAL, opacity: 0.55, rx: 2 })
  body += t(16, 39, 'Wave 1 (fleet-my7a5u75 · warm)', { size: 11, opacity: 0.78 })
  body += r(220, 30, 10, 10, { fill: TEAL, rx: 2 })
  body += t(236, 39, 'Wave 3 (fleet-my7zt9hm · warm · mean 122s)', {
    size: 11,
    weight: 600,
    fill: 'var(--accent-secondary, #0d6e66)',
  })

  // Mean dashed line for Wave 3 (122s)
  const meanX = xOf(122)
  body += ln(meanX, 50, meanX, 276, { stroke: TEAL, opacity: 0.3, dash: '4 4', width: 1.5 })
  body += t(meanX, 291, 'Wave 3 mean 122s', {
    size: 10.5,
    weight: 600,
    anchor: 'middle',
    fill: 'var(--accent-secondary, #0d6e66)',
  })

  shards.forEach((s, i) => {
    const y = 54 + i * 28
    body += t(0, y + 16, s.id, { size: 11.5, weight: 700 })
    // Wave 1 bar (top, 10px)
    const w1 = (s.w1 / maxVal) * maxW
    body += r(x0, y + 1, w1, 10, {
      fill: s.id === 'itest-7' ? ACCENT : NEUTRAL,
      opacity: s.id === 'itest-7' ? 0.85 : 0.48,
      rx: 2,
    })
    body += t(
      x0 + w1 + 6,
      y + 10,
      `${s.w1}s${s.id === 'itest-7' ? ' (standalone_poc spike)' : ''}`,
      {
        size: 10,
        weight: s.id === 'itest-7' ? 700 : 400,
        fill: s.id === 'itest-7' ? 'var(--accent-primary, #b43a0c)' : 'currentColor',
        opacity: s.id === 'itest-7' ? 1 : 0.7,
      }
    )
    // Wave 3 bar (bottom, 11px)
    const w3 = (s.w3 / maxVal) * maxW
    body += r(x0, y + 13, w3, 11, { fill: TEAL, rx: 2 })
    body += t(x0 + w3 + 6, y + 22, `${s.w3}s`, {
      size: 10.5,
      weight: 700,
      fill: 'var(--accent-secondary, #0d6e66)',
    })
  })
  body += ln(x0, 50, x0, 276, { opacity: 0.2 })
  body += t(
    0,
    312,
    'After prebuilding standalone_poc (8s) + splitting linux-itest-v1 cache + 13-unit LPT relay balancing: <30s spread',
    { size: 10.5, opacity: 0.6 }
  )
  return svg(
    H,
    'Per-shard command duration across 8 integration shards: Wave 1 ranged from 141s to 254s with an itest-7 standalone_poc spike; Wave 3 converged to 102s to 132s with a 122s mean',
    body
  )
}

// ----------------------------------------------------------- 15. ferryxPrepStack
// Runner setup breakdown (itest-6): Host VM 154s vs GHCR zstd container 110.9s.
function chartFerryxPrepStack() {
  const H = 228
  const maxVal = 160
  const x0 = 0
  const scale = 720 / maxVal
  let body = ''
  body += t(0, 18, 'Inside Runner Setup Time (Slowest Shard itest-6: 154s → 110.9s)', {
    size: 13,
    weight: 700,
  })

  // Row 1: Before (Host VM 154s)
  body += t(0, 44, 'Before · Host VM (b689bf9ab) — 154s setup + 134s run = 294s job', {
    size: 11.5,
    weight: 700,
    opacity: 0.85,
  })
  const beforeSegs = [
    { label: 'apt 59s', v: 59, fill: ACCENT, op: 0.95, textFill: '#fff' },
    { label: '12s', v: 12, fill: ACCENT, op: 0.68, textFill: '#fff' },
    { label: '', v: 7, fill: ACCENT, op: 0.45, textFill: '#fff' },
    { label: 'rust-cache 44s', v: 44, fill: NEUTRAL, op: 0.72, textFill: '#fff' },
    { label: '13s', v: 13, fill: NEUTRAL, op: 0.5, textFill: 'currentColor' },
    { label: 'aux 19s', v: 19, fill: NEUTRAL, op: 0.34, textFill: 'currentColor' },
  ]
  let bx = x0
  beforeSegs.forEach((seg) => {
    const w = seg.v * scale - 1.5
    body += r(bx, 52, w, 32, { fill: seg.fill, opacity: seg.op, rx: 2 })
    if (seg.label) {
      body += t(bx + w / 2, 72, seg.label, {
        size: 10.5,
        weight: 700,
        anchor: 'middle',
        fill: seg.textFill,
      })
    }
    bx += seg.v * scale
  })
  body += t(0, 99, '78s eliminated installation tax (apt 59s + rustup 12s + farm-tools 7s)', {
    size: 10.5,
    weight: 600,
    fill: 'var(--accent-primary, #b43a0c)',
  })

  // Row 2: After (GHCR zstd container 110.9s)
  body += t(
    0,
    128,
    'After · GHCR zstd Container (d25e484ff) — 110.9s setup + 131s run = 241.3s job (-52.7s)',
    {
      size: 11.5,
      weight: 700,
      fill: 'var(--accent-secondary, #0d6e66)',
    }
  )
  const afterSegs = [
    { label: 'zstd pull 44.0s', v: 44.0, fill: TEAL, op: 0.95, textFill: '#fff' },
    { label: 'rust-cache 39.9s', v: 39.9, fill: NEUTRAL, op: 0.72, textFill: '#fff' },
    { label: '9.4', v: 9.4, fill: NEUTRAL, op: 0.5, textFill: 'currentColor' },
    { label: 'aux 17.6s', v: 17.6, fill: NEUTRAL, op: 0.34, textFill: 'currentColor' },
  ]
  let ax = x0
  afterSegs.forEach((seg) => {
    const w = seg.v * scale - 1.5
    body += r(ax, 136, w, 32, { fill: seg.fill, opacity: seg.op, rx: 2 })
    if (seg.label) {
      body += t(ax + w / 2, 156, seg.label, {
        size: 10.5,
        weight: 700,
        anchor: 'middle',
        fill: seg.textFill,
      })
    }
    ax += seg.v * scale
  })
  // Saved space highlight bar
  const savedW = (154 - 110.9) * scale
  body += r(ax + 4, 136, savedW - 6, 32, { fill: TEAL, opacity: 0.12, rx: 2 })
  body += t(ax + 4 + (savedW - 6) / 2, 156, '-43.1s saved', {
    size: 11,
    weight: 700,
    anchor: 'middle',
    fill: 'var(--accent-secondary, #0d6e66)',
  })

  // Legend row
  const legend = [
    { x: 0, c: ACCENT, op: 0.95, label: 'Removed (apt 0s · rustup 0.1s · tools 0s)' },
    { x: 248, c: TEAL, op: 0.95, label: 'GHCR zstd pull (25.9–44.0s)' },
    { x: 448, c: NEUTRAL, op: 0.72, label: 'Fixed floor (rust-cache · checkout · ui)' },
  ]
  legend.forEach((item) => {
    body += r(item.x, 186, 10, 10, { fill: item.c, opacity: item.op, rx: 2 })
    body += t(item.x + 15, 195, item.label, { size: 10.5, opacity: 0.8 })
  })
  body += t(
    0,
    220,
    '8-shard mean container init 39.3s (min itest-3 25.9s) · compressed image 1,168 MB (gzip) → 1,033 MB (zstd)',
    { size: 10.5, opacity: 0.6 }
  )
  return svg(
    H,
    'Runner setup time breakdown on itest-6: Host VM spent 154s including 59s apt-get, 12s rustup, and 7s farm-tools; GHCR zstd container spent 110.9s with 0s apt-get and 44s zstd pull, cutting total job time from 294s to 241.3s',
    body
  )
}

// ----------------------------------------------------------- 16. ferryxSingleVsShard
// Single runner vs 8-shard free GHA vs dedicated always-on host (stacked: prep / compile / test).
function chartFerryxSingleVsShard() {
  const H = 226
  const rows = [
    {
      label: 'Free GHA Single Runner',
      sub: '4 vCPU / 16 GB ($0)',
      prep: 110,
      comp: 90,
      test: 423,
      totalText: '~623s+ (10m+)',
      em: false,
    },
    {
      label: 'Free GHA 8 Shards (Now)',
      sub: '32 vCPU / 128 GB ($0)',
      prep: 147,
      comp: 76,
      test: 55,
      totalText: '278s (4m 38s · measured)',
      em: true,
    },
    {
      label: 'Always-On Dedicated Host',
      sub: '16–32 cores (paid/owned)',
      prep: 0,
      comp: 20,
      test: 70,
      totalText: '~90s (1–2m · est.)',
      em: false,
    },
  ]
  const x0 = 186
  const maxW = 370
  const maxVal = 640
  const scale = maxW / maxVal
  let body = ''
  body += t(0, 18, 'The Free GHA Physical Floor: Single Runner vs 8 Shards vs Always-On Host', {
    size: 13,
    weight: 700,
  })
  // Legend
  body += r(0, 30, 10, 10, { fill: NEUTRAL, opacity: 0.65, rx: 2 })
  body += t(15, 39, 'Setup, cache & dispatch', { size: 10.5, opacity: 0.8 })
  body += r(176, 30, 10, 10, { fill: ACCENT, opacity: 0.85, rx: 2 })
  body += t(191, 39, 'Compile & link', { size: 10.5, opacity: 0.8 })
  body += r(296, 30, 10, 10, { fill: TEAL, rx: 2 })
  body += t(311, 39, 'Pure test exec (423s total)', { size: 10.5, opacity: 0.8 })

  rows.forEach((row, i) => {
    const y = 56 + i * 48
    body += t(0, y + 14, row.label, {
      size: 12,
      weight: 700,
      fill: row.em ? 'var(--accent-secondary, #0d6e66)' : 'currentColor',
    })
    body += t(0, y + 29, row.sub, { size: 10.5, opacity: 0.65 })
    let x = x0
    if (row.prep > 0) {
      const wp = row.prep * scale
      body += r(x, y + 5, wp - 1, 20, { fill: NEUTRAL, opacity: 0.65, rx: 2 })
      if (wp >= 46) {
        body += t(x + wp / 2, y + 19, `${row.prep}s`, {
          size: 10,
          weight: 700,
          anchor: 'middle',
          fill: '#fff',
        })
      }
      x += wp
    }
    const wc = row.comp * scale
    body += r(x, y + 5, wc - 1, 20, { fill: ACCENT, opacity: 0.85, rx: 2 })
    if (wc >= 38) {
      body += t(x + wc / 2, y + 19, `${row.comp}s`, {
        size: 10,
        weight: 700,
        anchor: 'middle',
        fill: '#fff',
      })
    }
    x += wc
    const wt = row.test * scale
    body += r(x, y + 5, wt, 20, { fill: TEAL, rx: 2 })
    if (wt >= 30) {
      body += t(x + wt / 2, y + 19, `${row.test}s`, {
        size: 10,
        weight: 700,
        anchor: 'middle',
        fill: '#fff',
      })
    }
    x += wt
    body += t(x + 8, y + 19, row.totalText, {
      size: 11.5,
      weight: 700,
      fill: row.em ? 'var(--accent-secondary, #0d6e66)' : 'currentColor',
    })
  })
  body += ln(x0, 50, x0, 198, { opacity: 0.2 })
  body += t(
    0,
    218,
    '8 shards compress pure test time 423s → 55s; half of the remaining 4m 38s is ephemeral VM + 1.4 GB cache floor.',
    { size: 10.5, opacity: 0.62 }
  )
  return svg(
    H,
    'Free GitHub Actions single runner versus 8 shards versus always-on host: single free runner takes over 623s, 8 free container shards measure 278s, and a dedicated always-on server with persistent target disk takes roughly 90s',
    body
  )
}

const out = {
  cost: chartCost(KO),
  perTurn: chartPerTurn(KO),
  turns: chartTurns(KO),
  cache: chartCache(KO),
  paradox: chartParadox(KO),
  lang: chartLang(KO),
  langmult: chartLangmult(KO),
  costEn: chartCost(EN),
  perTurnEn: chartPerTurn(EN),
  turnsEn: chartTurns(EN),
  cacheEn: chartCache(EN),
  paradoxEn: chartParadox(EN),
  langEn: chartLang(EN),
  langmultEn: chartLangmult(EN),
  logxideOverview: chartLogxideOverview(),
  logxideOverviewEn: chartLogxideOverview(),
  logxide315t: chartLogxide315t(),
  logxide315tEn: chartLogxide315t(),
  logxidePipeline: chartLogxidePipeline(),
  logxidePipelineEn: chartLogxidePipeline(),
  ferryxCiJourney: chartFerryxCiJourney(),
  ferryxCiJourneyEn: chartFerryxCiJourney(),
  ferryxCiArch: chartFerryxCiArch(),
  ferryxCiArchEn: chartFerryxCiArch(),
  ferryxMacosPivot: chartFerryxMacosPivot(),
  ferryxMacosPivotEn: chartFerryxMacosPivot(),
  ferryxShardBalance: chartFerryxShardBalance(),
  ferryxShardBalanceEn: chartFerryxShardBalance(),
  ferryxPrepStack: chartFerryxPrepStack(),
  ferryxPrepStackEn: chartFerryxPrepStack(),
  ferryxSingleVsShard: chartFerryxSingleVsShard(),
  ferryxSingleVsShardEn: chartFerryxSingleVsShard(),
}

writeFileSync('components/charts/svg-data.json', JSON.stringify(out, null, 2) + '\n')
console.log('wrote', Object.keys(out).length, 'figures:', Object.keys(out).join(', '))
