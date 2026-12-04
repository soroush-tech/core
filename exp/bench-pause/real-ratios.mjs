// One A/A sample of a real styled-system bench file: reads the harness's JSON
// results from <out> and prints one line with the `local` ratio per mode -
// today (one container, 3 rounds, one core), st (the same with V8 single
// threaded: no GC or compiler thread beside the benchmark), 2core (V8's
// threads get a second core), fresh5 (a new container per round, 5 of them;
// median across them) and fresh5st (fresh5 with V8 single threaded).
// Usage: node real-ratios.mjs <out> <file> <cpu model>
import { readFileSync } from 'node:fs'

const [out, file, cpu] = process.argv.slice(2)
const read = (name) => JSON.parse(readFileSync(`${out}/${name}.json`, 'utf8')).cases
const pick = (cases, key) => cases.find((c) => c.key === key)
const med = (xs) => [...xs].sort((a, b) => a - b)[xs.length >> 1]
const pct = (prev, local) => +((prev / local) * 100).toFixed(1)

const single = (name) => {
  const cases = read(name)
  return {
    avg: pct(pick(cases, 'previous').avg, pick(cases, 'local').avg),
    p75: pct(pick(cases, 'previous').p75, pick(cases, 'local').p75),
  }
}
const fresh = (prefix, n) => {
  const runs = Array.from({ length: n }, (_, i) => read(`${prefix}${i + 1}`))
  const stat = (key, s) => med(runs.map((cases) => pick(cases, key)[s]))
  return {
    avg: pct(stat('previous', 'avg'), stat('local', 'avg')),
    p75: pct(stat('previous', 'p75'), stat('local', 'p75')),
  }
}

console.log(
  JSON.stringify({
    file,
    cpu,
    localNs: +pick(read('today'), 'local').avg.toFixed(1),
    today: single('today'),
    st: single('st'),
    '2core': single('2core'),
    fresh5: fresh('fresh-', 5),
    fresh5st: fresh('fresh-st-', 5),
  })
)
