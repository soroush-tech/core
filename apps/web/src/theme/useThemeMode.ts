import { useSwitchTheme } from '@gild-ui/react/useSwitchTheme'

export interface ThemeMode {
  isDark: boolean
  toggleTheme: () => void
}

/**
 * The site's light/dark mode, switched through `ThemeModeProvider`. The theme's name is known only
 * once the page has hydrated, so until then it reads as the default, dark.
 */
export function useThemeMode(): ThemeMode {
  const [scheme, setTheme] = useSwitchTheme()
  const isDark = (scheme ?? 'dark') === 'dark'
  return { isDark, toggleTheme: () => setTheme(isDark ? 'light' : 'dark') }
}
