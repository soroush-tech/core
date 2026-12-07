import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { AppBar, type AppBarSize } from '@gild-ui/react/AppBar'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { Icon } from '@gild-ui/react/Icon'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { CardTitle } from './CardTitle'

const SIZES: AppBarSize[] = ['sm', 'md', 'lg']

export function AppBarCard() {
  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={
        <CardTitle title="APP_BAR" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/app-bar/`} />
      }
      caption="A top-level header container with a theme elevation shadow. size presets the padding; blur applies a frosted-glass backdrop filter."
    >
      <Flex flexDirection="column" gap={4}>
        {SIZES.map((size) => (
          <View key={size}>
            <Typography
              variant="caption"
              color="secondary"
              opacity={0.5}
              display="block"
              mb={1}
              fontFamily="mono"
            >
              SIZE_{size.toUpperCase()}
            </Typography>
            <AppBar size={size} color="terminal" elevation={4}>
              <Flex
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                width="100%"
              >
                <Typography variant="caption" color="primary" fontFamily="mono">
                  SOROUSH.TECH
                </Typography>
                <Icon name="menu" color="primary" size={16} />
              </Flex>
            </AppBar>
          </View>
        ))}
      </Flex>
    </Card>
  )
}
