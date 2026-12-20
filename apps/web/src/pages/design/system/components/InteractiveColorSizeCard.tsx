import { Card } from '@gild-ui/react/Card'
import { Button } from '@gild-ui/react/Button'
import type { ButtonColor, ButtonSize } from '@gild-ui/react/Button'
import { Checkbox } from '@gild-ui/react/Checkbox'
import { Switch } from '@gild-ui/react/Switch'
import { TextInput } from '@gild-ui/react/TextInput'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { Radio } from '@gild-ui/react/Radio'

const COLORS: ButtonColor[] = [
  'default',
  'primary',
  'secondary',
  'success',
  'error',
  'info',
  'warning',
]

const SIZES: ButtonSize[] = ['sm', 'md', 'lg']

export function InteractiveColorSizeCard() {
  return (
    <Card
      variant="bracketBox"
      bg="paper"
      p={5}
      flex="1"
      title="INTERACTIVE_COLOR_SIZE"
      caption="Button, Checkbox, Switch, and TextInput across all palette colors and all three sizes."
    >
      <Typography
        variant="caption"
        color="secondary"
        fontFamily="mono"
        opacity={0.5}
        display="block"
        mb={3}
        letterSpacing="widest"
      >
        Colors
      </Typography>

      <Flex flexDirection="column" gap={3} mb={6}>
        {COLORS.map((color) => (
          <Flex key={color} flexDirection="row" flexWrap="wrap" alignItems="center" gap={4}>
            <Typography
              variant="caption"
              color="secondary"
              fontFamily="mono"
              opacity={0.5}
              width="5rem"
              flexShrink={0}
              m={0}
            >
              {color}
            </Typography>
            <Button variant="contained" color={color} size="md">
              Button
            </Button>
            <Checkbox defaultChecked color={color} size="md" aria-label={`${color} checkbox`} />
            <Switch defaultChecked color={color} size="md" aria-label={`${color} toggle`} />
            <TextInput placeholder="INPUT..." color={color} variant="underline" size="md" />
          </Flex>
        ))}
      </Flex>

      <Typography
        variant="caption"
        color="secondary"
        fontFamily="mono"
        opacity={0.5}
        display="block"
        mb={3}
        letterSpacing="widest"
      >
        Sizes
      </Typography>

      <Flex flexDirection="column" gap={3}>
        {SIZES.map((size) => (
          <Flex key={size} flexDirection="row" flexWrap="wrap" alignItems="center" gap={4}>
            <Typography
              variant="caption"
              color="secondary"
              fontFamily="mono"
              opacity={0.5}
              width="5rem"
              flexShrink={0}
              m={0}
            >
              {size}
            </Typography>
            <Button borderRadius="sm" variant="contained" color="primary" size={size}>
              {size.toUpperCase()}
            </Button>
            <Checkbox color="primary" size={size} aria-label={`${size} size checkbox`} />
            <Radio color="primary" size={size} />
            <Switch color="primary" size={size} aria-label={`${size} size toggle`} />
            <TextInput
              placeholder="INPUT..."
              borderRadius="sm"
              color="primary"
              variant="outlined"
              size={size}
            />
          </Flex>
        ))}
      </Flex>
    </Card>
  )
}
