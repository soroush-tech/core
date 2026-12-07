import { createTheme, darkTheme, defineThemes } from '@gild-ui/core/theme'
import { syntaxDark } from '@gild-ui/react-markdown'

// Gild UI's darkTheme with the editor's green-on-black brand colors (the colors the design
// system's dark baseTheme had before 0.1.0, where baseTheme became colorless), plus the matching
// CodeBlock syntax tokens - `theme.syntax` has no runtime fallback, so any theme rendering
// markdown must merge one.
const editor = createTheme(darkTheme, {
  palette: {
    default: { main: '#262626', light: '#363636', dark: '#0E0E0E' },
    primary: { main: '#00FC40', light: '#9CFF93', dark: '#006413' },
    secondary: { main: '#B3EEB1', light: '#D4F9D2', dark: '#5ACC57' },
    success: { main: '#009928', light: '#00FC40', dark: '#006413', contrastText: '#FFFFFF' },
    error: { main: '#FF3B30', light: '#FF9590', dark: '#E0251A', contrastText: '#FFFFFF' },
    info: { main: '#00B8D9', light: '#33D9FF', dark: '#0099CC' },
    warning: { main: '#FFD930', light: '#FFF0A0', dark: '#CCA800' },
  },
  background: { grid: '#00FC400F' },
  text: {
    primary: '#00FC40',
    disabled: '#363636',
    error: '#D70015',
    success: '#009928',
    info: '#00B8D9',
    warning: '#8C6D00',
  },
  border: { light: '#E8FFE51A', primary: '#00FC40', dark: '#006413' },
  syntax: syntaxDark,
})

export const themes = defineThemes({ editor }, {})

export const editorTheme = themes.editor

declare module '@gild-ui/core/theme' {
  interface Register {
    themes: typeof themes
  }
}
