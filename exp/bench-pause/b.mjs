// A styled-system-like workload: builds style objects from responsive props.
const keys = [
  'gridGap',
  'gridColumnGap',
  'gridRowGap',
  'gridColumn',
  'gridRow',
  'gridAutoFlow',
  'gridAutoColumns',
  'gridAutoRows',
  'gridTemplateColumns',
  'gridTemplateRows',
  'gridTemplateAreas',
  'gridArea',
]
const theme = { space: [0, 4, 8, 16, 32, 64], breakpoints: ['40em', '52em', '64em'] }

export function work() {
  const out = []
  for (let i = 0; i < 20; i++) {
    const props = {}
    for (const k of keys) props[k] = i % 3 === 0 ? [i % 6, (i + 1) % 6, (i + 2) % 6] : i % 6
    const style = {}
    for (const k in props) {
      const v = props[k]
      if (Array.isArray(v)) {
        style[k] = theme.space[v[0]] + 'px'
        for (let b = 1; b < v.length; b++) {
          const mq = `@media screen and (min-width: ${theme.breakpoints[b - 1]})`
          style[mq] = { ...style[mq], [k]: theme.space[v[b]] + 'px' }
        }
      } else style[k] = theme.space[v] + 'px'
    }
    out.push(style)
  }
  return out
}
