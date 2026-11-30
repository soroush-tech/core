// Summarizes the merged results: per mode, the ratio's bias (mean - 100)
// and spread (worst distance from 100), for the avg and the p50 gate.
import { readFileSync } from 'node:fs'

const rows = readFileSync(process.argv[2], 'utf8')
  .trim()
  .split('\n')
  .map((l) => JSON.parse(l))
const groups = new Map()
for (const r of rows) {
  const key = `${r.mode} ${r.pauseMs}ms`
  if (!groups.has(key)) groups.set(key, [])
  groups.get(key).push(r)
}
const stats = (xs) => {
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length
  const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / xs.length)
  return `mean ${mean.toFixed(1)} | sd ${sd.toFixed(1)} | range ${Math.min(...xs).toFixed(1)}-${Math.max(...xs).toFixed(1)}`
}
for (const [key, rs] of groups) {
  console.log(`${key.padEnd(24)} n=${rs.length}`)
  console.log(`  avg  ${stats(rs.map((r) => r.avg))}`)
  console.log(`  p50  ${stats(rs.map((r) => r.p50))}`)
}
