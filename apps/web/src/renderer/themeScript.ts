import { createHash } from 'node:crypto'
import { themeScript } from '@gild-ui/react/ThemeScript'
import { themes } from 'src/theme/themes'

// Puts the theme the visitor chose on <html> before the first paint: the page holds both themes as
// CSS, and the header's switch stores the choice. Server-only (node:crypto): +onRenderHtml imports it.
const source = themeScript({ names: Object.keys(themes), defaultTheme: 'dark' })

/** The inline `<script>` for the page's head - what Gild UI's `ThemeScript` renders. */
export const themeScriptTag = `<script>${source}</script>`

/** The script's CSP source: the production CSP allows this one inline script by its hash. */
export const themeScriptHash = `'sha256-${createHash('sha256').update(source).digest('base64')}'`
