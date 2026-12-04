// Summarizes the real-file A/A samples: per file and mode, the ratio's mean,
// sd and range (true value 100%), for the avg gate and p75; then the runners'
// CPU models and how far the same file's absolute time differs between them.
import { readFileSync } from 'node:fs'

const all = readFileSync(process.argv[2], 'utf8')
  .trim()
  .split('\n')
  .filter(Boolean)
  .map((l) => JSON.parse(l))
// A crashed sandbox is recorded as { file, cpu, failed: <mode>, exit }.
for (const f of all.filter((r) => r.failed)) {
  console.log(`FAILED ${f.file} ${f.failed} exit ${f.exit} on ${f.cpu}`)
}
const rows = all.filter((r) => !r.failed)
const fmt = (xs) => {
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length
  const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / xs.length)
  return `mean ${mean.toFixed(1)} | sd ${sd.toFixed(1)} | range ${Math.min(...xs).toFixed(1)}-${Math.max(...xs).toFixed(1)}`
}
const files = [...new Set(rows.map((r) => r.file))]
for (const file of files) {
  const rs = rows.filter((r) => r.file === file)
  console.log(`${file}  n=${rs.length}`)
  for (const mode of ['today', 'st', '2core', 'fresh5', 'fresh5st']) {
    console.log(`  ${mode.padEnd(8)} avg ${fmt(rs.map((r) => r[mode].avg))}`)
    console.log(`  ${''.padEnd(8)} p75 ${fmt(rs.map((r) => r[mode].p75))}`)
  }
}
console.log('runners (cpu: local avg ns per file)')
for (const cpu of [...new Set(rows.map((r) => r.cpu))]) {
  const parts = files.map((f) => {
    const ns = rows.filter((r) => r.cpu === cpu && r.file === f).map((r) => r.localNs)
    return ns.length ? `${f} ${Math.min(...ns)}-${Math.max(...ns)}` : `${f} -`
  })
  console.log(`  ${cpu} (n=${rows.filter((r) => r.cpu === cpu).length}): ${parts.join(' | ')}`)
}
