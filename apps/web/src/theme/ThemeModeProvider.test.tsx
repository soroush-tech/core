import { act, renderHook } from '@testing-library/react'
import { useTheme } from '@gild-ui/react/useTheme'
import { afterEach, describe, it, expect } from 'vitest'
import type { ReactNode } from 'react'
import { dark, light } from 'src/theme/themes'
import { ThemeModeProvider } from './ThemeModeProvider'
import { useThemeMode } from './useThemeMode'

const wrapper = ({ children }: { children: ReactNode }) => (
  <ThemeModeProvider>{children}</ThemeModeProvider>
)

const renderMode = () =>
  renderHook(() => ({ theme: useTheme(), mode: useThemeMode() }), { wrapper })

describe('ThemeModeProvider', () => {
  // The chosen theme outlives a render (the switch keeps it for the page), so put it back to dark.
  afterEach(() => {
    const { result, unmount } = renderMode()
    if (!result.current.mode.isDark) act(() => result.current.mode.toggleTheme())
    unmount()
    document.documentElement.removeAttribute('data-theme')
  })

  it('provides the brand dark theme by default', () => {
    const { result } = renderMode()
    expect(result.current.mode.isDark).toBe(true)
    expect(result.current.theme).toMatchObject({ name: dark.name })
    expect(result.current.theme.palette.primary.main).toBe(dark.palette.primary.main)
  })

  it('switches to the brand light theme on toggle, through <html data-theme>', () => {
    const { result } = renderMode()
    act(() => result.current.mode.toggleTheme())
    expect(result.current.mode.isDark).toBe(false)
    expect(result.current.theme).toMatchObject({ name: light.name })
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  })

  it('switches back to dark on a second toggle', () => {
    const { result } = renderMode()
    act(() => result.current.mode.toggleTheme())
    act(() => result.current.mode.toggleTheme())
    expect(result.current.mode.isDark).toBe(true)
    expect(result.current.theme).toMatchObject({ name: dark.name })
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })
})
