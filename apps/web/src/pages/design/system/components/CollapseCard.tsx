import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Collapse } from '@gild-ui/react/Collapse'
import { Flex } from '@gild-ui/react/Flex'
import { Paper } from '@gild-ui/react/Paper'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

export function CollapseCard() {
  const [isShown, setIsShown] = useState(true)

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={
        <CardTitle title="COLLAPSE" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/collapse/`} />
      }
      caption="Opens and closes its content by its height, measured as it starts, so content that grows keeps showing. Closed with no collapsedSize, it is hidden from the tab order."
    >
      <Flex flexDirection="column" gap={4} alignItems="flex-start">
        <Button
          variant="outlined"
          color="primary"
          size="sm"
          onClick={() => setIsShown((shown) => !shown)}
        >
          {isShown ? 'HIDE' : 'SHOW'}
        </Button>
        <Collapse isShown={isShown}>
          <Paper elevation={0} bg="default" p={4}>
            <Typography variant="overline" color="primary" fontFamily="mono" display="block">
              COLLAPSE_TARGET
            </Typography>
          </Paper>
        </Collapse>
      </Flex>
    </Card>
  )
}
