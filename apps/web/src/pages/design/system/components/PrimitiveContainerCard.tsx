import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { Paper } from '@gild-ui/react/Paper'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'

const CONTAINERS = [
  { aspectRatio: '16/9', label: 'ASPECT: 16:9', token: 'TOKEN_SPACE_8' },
  { aspectRatio: '1', label: 'ASPECT: 1:1', token: 'TOKEN_SPACE_12' },
] as const

export function PrimitiveContainerCard() {
  return (
    <Card variant="bracketBox" bg="paper" p={5} flex={[null, null, '1 1 280px']}>
      <Flex
        flexDirection="row"
        flexWrap="wrap"
        justifyContent="space-between"
        alignItems="flex-start"
        gap={2}
        mb={5}
      >
        <View>
          <Typography variant="caption" color="primary" display="block" mb={1} fontFamily="mono">
            PRIMITIVE_CONTAINER
          </Typography>
          <Typography variant="caption" color="secondary" letterSpacing="widest">
            Structural Layering &amp; Scale
          </Typography>
        </View>
        <Typography variant="caption" color="secondary" opacity={0.5} fontFamily="mono">
          POS: 0,0,1 / Z: 10
        </Typography>
      </Flex>

      <Flex flexDirection="row" flexWrap="wrap" gap={4}>
        {CONTAINERS.map(({ aspectRatio, label, token }) => (
          <Flex key={aspectRatio} flex="1">
            <Paper
              elevation={0}
              aspectRatio={aspectRatio}
              bg="default"
              display="flex"
              alignItems="center"
              justifyContent="center"
              mb={2}
            >
              <Typography variant="caption" color="secondary" opacity={0.5} fontFamily="mono">
                {label}
              </Typography>
            </Paper>
            <Flex flexDirection="row" flexWrap="wrap" justifyContent="space-between" gap={1}>
              <Typography variant="caption" color="secondary" fontFamily="mono">
                {token}
              </Typography>
              <Typography variant="caption" color="primary" fontFamily="mono">
                VALID
              </Typography>
            </Flex>
          </Flex>
        ))}
      </Flex>
    </Card>
  )
}
