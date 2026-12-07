import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Slide } from '@gild-ui/react/Slide'
import { Flex } from '@gild-ui/react/Flex'
import { Paper } from '@gild-ui/react/Paper'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { CardTitle } from './CardTitle'

export function SlideCard() {
  const [isShown, setIsShown] = useState(true)

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="SLIDE" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/slide/`} />}
      caption="Slides one child in from an edge of the window. Here an overflow-hidden frame clips it so it appears to enter from the card edge instead."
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
        <View overflow="hidden" width="100%">
          <Slide isShown={isShown} direction="right">
            <Paper elevation={0} bg="default" p={4}>
              <Typography variant="overline" color="primary" fontFamily="mono" display="block">
                SLIDE_TARGET
              </Typography>
            </Paper>
          </Slide>
        </View>
      </Flex>
    </Card>
  )
}
