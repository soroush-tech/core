import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { FontStyle } from 'src/common/FontStyle'
import { CardTitle } from './CardTitle'

export function FontCard() {
  return (
    <Card variant="bracketBox" bg="paper" p={5} title={<CardTitle title="FONT_SYSTEM" />}>
      <Flex flexDirection="row" flexWrap="wrap" gap={3}>
        <FontStyle variant="body" />
        <FontStyle variant="mono" />
      </Flex>
    </Card>
  )
}
