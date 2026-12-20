import type { ReactNode } from 'react'
import { ThemeProvider } from '@gild-ui/react/ThemeProvider'
import { themes } from 'src/theme/themes'

// Declares both brand themes on the page, each as CSS variables under <html data-theme="...">.
// `useThemeMode` switches between them: the choice is stored in the browser, and the ThemeScript
// in the page's head (src/renderer/+onRenderHtml.tsx) applies it before the first paint.
export function ThemeModeProvider({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <ThemeProvider themes={themes} defaultTheme="dark">
      {children}
    </ThemeProvider>
  )
}
