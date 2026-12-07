import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { Grid } from '@gild-ui/react/Grid'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

export function GridCard() {
  return (
    <Card
      bg="paper"
      p={5}
      flex="1"
      variant="bracketBox"
      title={<CardTitle title="GRID" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/grid/`} />}
      caption="Extends View with display:grid. Adds gap and the full set of CSS Grid layout props."
    >
      <Grid gridTemplateColumns="repeat(3, 1fr)" gap={2} mb={3}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Flex key={n} bg="default" p={2} alignItems="center" justifyContent="center">
            <Typography variant="caption" color="secondary" fontFamily="mono" opacity={0.5}>
              {n}
            </Typography>
          </Flex>
        ))}
      </Grid>
      <Typography variant="caption" color="secondary" fontFamily="mono">
        3_COL / GAP_2
      </Typography>
    </Card>
  )
}
