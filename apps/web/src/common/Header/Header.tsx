import { useState } from 'react'
import SunIcon from 'src/assets/sun.svg?react'
import MoonIcon from 'src/assets/moon.svg?react'
import { styled } from '@gild-ui/react/styled'
import { AppBar, type AppBarPosition } from '@gild-ui/react/AppBar'
import { View } from '@gild-ui/react/View'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { Switch } from '@gild-ui/react/Switch'
import { Button } from '@gild-ui/react/Button'
import { Icon } from '@gild-ui/react/Icon'
import { Drawer } from '@gild-ui/react/Drawer'
import { Link } from '@gild-ui/react/Link'
import { Logo } from 'src/common/Logo'
import { Navbar } from 'src/common/Navbar'
import { alpha, whenScheme } from '@gild-ui/react/css'
import { useThemeMode } from 'src/theme/useThemeMode'

export interface HeaderProps {
  position?: AppBarPosition
}

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/npm/', label: 'Packages' },
  { href: '/articles/', label: 'Articles' },
]

const MOBILE_BREAKPOINT = '768px'

// Inline nav for wide screens; hidden below the mobile breakpoint.
const DesktopNav = styled(View, { label: 'DesktopNav' })`
  @media (max-width: ${MOBILE_BREAKPOINT}) {
    display: none;
  }
`

// Hamburger trigger; only shown below the mobile breakpoint.
const MobileMenuButton = styled(View, { label: 'MobileMenuButton' })`
  display: none;
  @media (max-width: ${MOBILE_BREAKPOINT}) {
    display: flex;
  }
`

// The bar's hairline, from the theme's CSS variables so it follows <html data-theme> from the
// first paint.
const HeaderBar = styled(AppBar, { label: 'HeaderBar' })(({ theme }) => ({
  borderBottom: `1px solid ${alpha(theme.border.primary, 0.2)}`,
}))

// Both mode icons are rendered and CSS shows the one for the theme on <html>, so a stored light
// choice shows the sun from the first paint, before the page hydrates.
const MoonSlot = styled('span', { label: 'MoonSlot' })(({ theme }) => ({
  display: 'inline-flex',
  color: theme.text.primary,
  [whenScheme('light')]: { display: 'none' },
}))

const SunSlot = styled('span', { label: 'SunSlot' })(({ theme }) => ({
  display: 'inline-flex',
  color: theme.text.primary,
  [whenScheme('dark')]: { display: 'none' },
}))

export function Header({ position = 'fixed' }: Readonly<HeaderProps>) {
  const { isDark, toggleTheme } = useThemeMode()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <HeaderBar
      elevation={0}
      position={position}
      top={0}
      left={0}
      height="64px"
      px={0}
      color="appBar"
      blur
    >
      {/* The bar spans the viewport; its content sits on the page frame */}
      <Flex
        layout
        height="100%"
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Flex flexDirection="row" alignItems="center" gap={2}>
          <Link href="https://soroush.tech/" underline="none" display="inline-flex">
            <Logo size={48} />
          </Link>
          <Typography
            as="span"
            fontSize={2}
            fontWeight="bold"
            letterSpacing="tighter"
            color="initial"
          >
            SOROUSH™
          </Typography>
        </Flex>

        <DesktopNav>
          <Navbar
            aria-label="Main"
            items={NAV_ITEMS}
            direction="horizontal"
            gap={4}
            variant="button"
            letterSpacing="tight"
          />
        </DesktopNav>

        <Flex flexDirection="row" alignItems="center" gap={3}>
          <Flex flexDirection="row" alignItems="center" gap={2}>
            {/* Hidden on phones so the bar fits; the switch keeps its aria-label */}
            <Typography
              variant="caption"
              letterSpacing="widest"
              color="primary"
              display={['none', 'block']}
            >
              MODE
            </Typography>
            <Switch
              checked={isDark}
              onChange={toggleTheme}
              variant="inside"
              color="primary"
              size="sm"
              bg="default"
              aria-label="Toggle theme"
            />
            <MoonSlot>
              <MoonIcon width={14} height={14} />
            </MoonSlot>
            <SunSlot>
              <SunIcon width={14} height={14} />
            </SunSlot>
          </Flex>
          <MobileMenuButton>
            <Button
              variant="text"
              size="sm"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
            >
              <Icon name="menu" color="initial" />
            </Button>
          </MobileMenuButton>
        </Flex>
      </Flex>

      <Drawer
        id="mobile-menu"
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        anchor="right"
      >
        <Flex
          flexDirection="column"
          gap={2}
          p={6}
          width="260px"
          onClick={() => setIsMenuOpen(false)}
        >
          <Navbar
            aria-label="Mobile"
            items={NAV_ITEMS}
            direction="vertical"
            gap={3}
            variant="button"
            letterSpacing="tight"
          />
        </Flex>
      </Drawer>
    </HeaderBar>
  )
}
