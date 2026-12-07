// Self-hosted webfonts, bundled by Vite and served from our own origin so they load within the
// CSP's `default-src 'self'`. Space Grotesk (body/heading) and JetBrains Mono (mono): variable
// `wght` axis - one file covers every weight, which also satisfies `font-synthesis: none` (no
// missing weights to synthesize).
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import { Global } from '@gild-ui/react/Global'
import { globalStyles, type ThemeRefs } from '@gild-ui/react/engine'
import type { Theme } from '@gild-ui/core/theme'

// The theme here is the CSS variable of each token, as in every style function.
const globalLocalStyles = (theme: ThemeRefs<Theme>) => ({
  html: { fontFamily: theme.fonts.body },
  '#root': { minHeight: '100dvh' },
})

// This app's own global CSS - brand font-family and #root sizing. Rendered inside
// ThemeProvider so styles resolve against the active brand theme. The package's own
// `globalStyles` (box-sizing/margin/table resets, theme-driven body colors) composes
// alongside it - that reset is shared, not this app's concern.
export const GlobalStyles = () => <Global styles={[globalLocalStyles, globalStyles]} />
