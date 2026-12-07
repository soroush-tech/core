import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Fade } from '@gild-ui/react/Fade'
import { Flex } from '@gild-ui/react/Flex'
import { Paper } from '@gild-ui/react/Paper'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

export function FadeCard() {
  const [isShown, setIsShown] = useState(true)

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="FADE" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/fade/`} />}
      caption="Fades one child in and out by its opacity, timed by theme.transitions. Out, the child is hidden, so it takes no click or focus."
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
        <Fade isShown={isShown}>
          <Paper elevation={0} bg="default" p={4}>
            <Typography variant="overline" color="primary" fontFamily="mono" display="block">
              FADE_TARGET
            </Typography>
          </Paper>
        </Fade>
      </Flex>
    </Card>
  )
}
