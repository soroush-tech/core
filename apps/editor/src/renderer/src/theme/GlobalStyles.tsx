// Self-hosted webfonts, bundled by Vite and served from our own origin so they load
// within the CSP's `default-src 'self'` - same pattern as apps/web.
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

// App font-family + #root sizing composed with the package reset (box-sizing,
// margins, theme-driven body colors). Must render inside ThemeProvider.
export const GlobalStyles = () => <Global styles={[globalLocalStyles, globalStyles]} />
