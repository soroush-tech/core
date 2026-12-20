import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { useLoopingValue } from 'src/hooks/useLoopingValue'
import { Card } from '@gild-ui/react/Card'
import { CircularProgress, type CircularProgressEasing } from '@gild-ui/react/CircularProgress'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { CardTitle } from './CardTitle'

const EASINGS: CircularProgressEasing[] = ['linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out']

/**
 * The value-driven row, on a 10s loop. It holds the value itself, so each new value renders this
 * row again and not the card, its title or the indeterminate row.
 */
function DeterminateRow() {
  const value = useLoopingValue(10000)

  return (
    <Flex flexDirection="row" alignItems="flex-end" gap={2} flexWrap="wrap">
      <View textAlign="center">
        <CircularProgress
          variant="determinate"
          showTrack
          value={value}
          color="primary"
          size="48px"
          mb={2}
        />
        <Typography
          variant="caption"
          color="secondary"
          opacity={0.5}
          display="block"
          fontFamily="mono"
        >
          {value}%
        </Typography>
      </View>
      {EASINGS.map((easing) => (
        <View key={easing} textAlign="center">
          <CircularProgress
            showTrack
            value={value}
            spinning
            variant="determinate"
            disableShrink
            color="primary"
            size="48px"
            easing={easing}
            mb={2}
          />
          <Typography
            variant="caption"
            color="secondary"
            opacity={0.5}
            display="block"
            fontFamily="mono"
          >
            {easing}
          </Typography>
        </View>
      ))}
    </Flex>
  )
}

export function CircularProgressCard() {
  return (
    <Card
      elevation={0}
      bg="paper"
      flex={1}
      p={5}
      variant="bracketBox"
      title={
        <CardTitle
          title="CIRCULAR_PROGRESS"
          docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/circular-progress/`}
        />
      }
      caption="Indeterminate loops continuously with configurable easing. Determinate is value-driven (0-100) on a 10s loop."
    >
      <Flex flexDirection="column" gap={5}>
        <Flex flexDirection="row" alignItems="flex-end" gap={2} flexWrap="wrap">
          <View textAlign="center">
            <CircularProgress color="primary" size="48px" mb={2} />
            <Typography
              variant="caption"
              color="secondary"
              opacity={0.5}
              display="block"
              fontFamily="mono"
            >
              default
            </Typography>
          </View>
          {EASINGS.map((easing) => (
            <View key={easing} textAlign="center">
              <CircularProgress color="primary" showTrack size="48px" easing={easing} mb={2} />
              <Typography
                variant="caption"
                color="secondary"
                opacity={0.5}
                display="block"
                fontFamily="mono"
              >
                {easing}
              </Typography>
            </View>
          ))}
        </Flex>

        <DeterminateRow />
      </Flex>
    </Card>
  )
}
