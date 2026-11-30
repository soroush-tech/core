// One A/A sample of a real styled-system bench file: reads the harness's JSON
// results from <out> and prints one line with the `local` ratio per mode -
// today (one container, 3 rounds), inproc5 (one container, 5 rounds) and
// fresh3/fresh5 (a new container per round; median across them).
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
const fresh = (n) => {
  const runs = Array.from({ length: n }, (_, i) => read(`fresh-${i + 1}`))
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
    inproc5: single('inproc5'),
    fresh3: fresh(3),
    fresh5: fresh(5),
  })
)
