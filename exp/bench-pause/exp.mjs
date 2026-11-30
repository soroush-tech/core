// A/A test: `local` and `previous` are byte-identical modules, so the true
// ratio is 100%. Mirrors the harness: gc 'once', 3 rounds, median per case.
// Modes: seq (today: one run() per round, local then previous),
//        pause (each case its own run(), then sleep PAUSE ms),
//        interleave (order flips every round), interleave-pause.
import { bench, run } from 'mitata'
import * as A from './a.mjs'
import * as B from './b.mjs'

const [mode, pauseArg] = process.argv.slice(2)
const pauseMs = Number(pauseArg ?? 0)
const rounds = 3
const silent = { print() {} }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const cases = [
  ['local', A.work],
  ['previous', B.work],
]
const per = { local: { avg: [], p50: [] }, previous: { avg: [], p50: [] } }
const record = (b) => {
  per[b.alias].avg.push(b.runs[0].stats.avg)
  per[b.alias].p50.push(b.runs[0].stats.p50)
}

for (let i = 0; i < rounds; i++) {
  const order = mode.startsWith('interleave') && i % 2 ? [...cases].reverse() : cases
  if (mode.endsWith('pause')) {
    for (const [name, fn] of order) {
      bench(name, fn).gc('once')
      ;(await run(silent)).benchmarks.forEach(record)
      await sleep(pauseMs)
    }
  } else {
    for (const [name, fn] of order) bench(name, fn).gc('once')
    ;(await run(silent)).benchmarks.forEach(record)
  }
}

const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]
const ratio = (stat) => (med(per.previous[stat]) / med(per.local[stat])) * 100
console.log(
  JSON.stringify({ mode, pauseMs, avg: +ratio('avg').toFixed(1), p50: +ratio('p50').toFixed(1) })
)
