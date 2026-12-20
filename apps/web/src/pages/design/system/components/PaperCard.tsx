import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { Paper } from '@gild-ui/react/Paper'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

const ELEVATIONS = [1, 3, 4, 5] as const

export function PaperCard() {
  return (
    <Card
      variant="bracketBox"
      bg="paper"
      p={5}
      flex={[null, null, '1 1 400px']}
      title={<CardTitle title="PAPER" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/paper/`} />}
      caption="Paper is an Surface components and shadow styles emulate physical surfaces and depth."
    >
      <Flex flexDirection="column" gap={3}>
        {ELEVATIONS.map((elevation) => (
          <Paper key={elevation} elevation={elevation} bg="default" px={3} py={1.5}>
            <Typography variant="caption" color="secondary" fontFamily="mono" opacity={0.5}>
              ELEVATION_{elevation}
            </Typography>
          </Paper>
        ))}
      </Flex>
    </Card>
  )
}
