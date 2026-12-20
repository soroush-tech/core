import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { useLoopingValue } from 'src/hooks/useLoopingValue'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { LinearProgress, type LinearProgressProps } from '@gild-ui/react/LinearProgress'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { CardTitle } from './CardTitle'

type Demo = { key: string; label: string; props: LinearProgressProps }

/** The demos that need no value: they loop by themselves. */
const STATIC_DEMOS: Demo[] = [
  { key: 'indeterminate', label: 'INDETERMINATE', props: {} },
  { key: 'query', label: 'QUERY', props: { variant: 'query' } },
]

/** One labelled demo row. */
function DemoRow({ demo: { key, label, props } }: Readonly<{ demo: Demo }>) {
  return (
    <View>
      <Typography
        variant="caption"
        color="secondary"
        opacity={0.5}
        display="block"
        mb={1}
        fontFamily="mono"
      >
        {label}
      </Typography>
      <LinearProgress aria-label={`${key} demo`} {...props} />
    </View>
  )
}

/**
 * The value-driven rows, on a shared 10s loop. They hold the value themselves, so each new value
 * renders these rows again and not the card, its title or the rows that need no value.
 */
function ValueDemos() {
  const value = useLoopingValue(10000)
  const valueBuffer = Math.min(value + 20, 100)

  const demos: Demo[] = [
    {
      key: 'determinate',
      label: `DETERMINATE_${value}%`,
      props: { variant: 'determinate', value },
    },
    {
      key: 'buffer',
      label: `BUFFER_${value}/${valueBuffer}`,
      props: { variant: 'determinate', buffer: true, value, valueBuffer },
    },
    {
      key: 'round-thick-spin',
      label: 'ROUND_THICK_SPIN',
      props: {
        variant: 'determinate',
        value,
        spinning: true,
        round: true,
        thickness: 8,
      },
    },
  ]

  return (
    <>
      {demos.map((demo) => (
        <DemoRow key={demo.key} demo={demo} />
      ))}
    </>
  )
}

export function LinearProgressCard() {
  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={
        <CardTitle
          title="LINEAR_PROGRESS"
          docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/linear-progress/`}
        />
      }
      caption="The horizontal counterpart of CircularProgress. Value-driven rows follow a shared 10s loop; spinning sends the value segment travelling along the track, wrapping past the end."
    >
      <Flex flexDirection="column" gap={4}>
        {STATIC_DEMOS.map((demo) => (
          <DemoRow key={demo.key} demo={demo} />
        ))}
        <ValueDemos />
      </Flex>
    </Card>
  )
}
