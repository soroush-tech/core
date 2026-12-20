# Header

Application header built on `AppBar`. Contains the site logo linking to the homepage, primary navigation links, and a `Switch` for toggling between dark and light themes.

```tsx
// No props - the Header is self-contained.
<Header />
```

---

## Layout

Three-column `AppBar` using `flexDirection="row"` + `justifyContent="space-between"`:

| Slot   | Component             | Details                                            |
| ------ | --------------------- | -------------------------------------------------- |
| Root   | `AppBar`              | `position="fixed"`, `height="64px"`, `px={6}`      |
| Left   | `Flex` (row)          | `Logo` (40 px) + `"SOROUSH"` wordmark              |
| Center | `Flex as="nav"` (row) | `NavLink` × 4 - Home · About · Projects · Articles |
| Right  | `Flex` (row)          | `"MODE"` label + `Switch` + Sun / Moon icon        |

---

## Styling

| Property      | Value                                                       |
| ------------- | ----------------------------------------------------------- |
| Position      | `fixed`, `top: 0`, `left: 0`, `zIndex: 50`                  |
| Height        | `64px`                                                      |
| Background    | `theme.background.primary` + `"CC"` suffix (≈ 80 % opacity) |
| Backdrop blur | `blur(12px)` via `backdropFilter` + `-webkit-` prefix       |
| Border-bottom | `1px solid alpha(theme.border.primary, 0.2)` (20 % opacity) |

The frosted-glass effect requires the page content to scroll beneath the header - do not add an opaque background or remove the `backdropFilter`.

---

## Theme toggle

The `Switch` is bound to `useThemeMode()` from `src/theme/useThemeMode`:

- `checked={isDark}` - switch is on when dark mode is active (default)
- `onChange={toggleTheme}` - clicking the switch calls `toggleTheme`, which switches the site's theme

`ThemeModeProvider` puts both themes on the page, each as CSS variables under `<html data-theme="...">`. Toggling changes that attribute and stores the choice in the browser; the theme script in the page's head applies a stored choice before the first paint. The header's colors come from those CSS variables, and both icons are rendered: CSS shows the moon in dark mode and the sun in light mode, so the header is right before hydration.

---

## Props

`Header` accepts no props. It is a self-contained composition.

---

## Cross-component dependencies

| Import                                       | Used for                      |
| -------------------------------------------- | ----------------------------- |
| `@gild-ui/react/AppBar`                      | Root element                  |
| `@gild-ui/react/Switch`                      | Theme toggle control          |
| `@gild-ui/react/Flex`, `@gild-ui/react/View` | Layout                        |
| `src/common/NavLink`                         | Active-aware navigation links |
| `src/theme/useThemeMode`                     | Theme state + toggle function |
