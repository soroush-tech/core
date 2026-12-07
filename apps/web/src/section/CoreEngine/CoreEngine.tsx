import { styled } from '@gild-ui/react/styled'
import { Flex } from '@gild-ui/react/Flex'
import { View } from '@gild-ui/react/View'
import { Grid } from '@gild-ui/react/Grid'
import { Typography } from '@gild-ui/react/Typography'
import { Paper } from '@gild-ui/react/Paper'
import { Icon } from '@gild-ui/react/Icon'
import { specs } from './CoreEngine.data'

// 1px hairline gaps: the grid's background shows through the gaps as hairlines between the tiles
const HairlineGrid = styled(Grid, { label: 'HairlineGrid' })`
  background-color: ${({ theme }) => theme.border.light};
`

// :hover background change - no styled-system hover prop
const EngineTile = styled(Paper, { label: 'EngineTile' })`
  &:hover {
    background-color: ${({ theme }) => theme.background.paper};
  }
`

export function CoreEngine() {
  return (
    <View as="section" bg="terminal" py={10}>
      <Grid layout>
        <Flex span="full" alignItems="center" gap={2} mb={10} textAlign="center">
          <Typography variant="overline" color="primary" fontWeight="bold" letterSpacing="widest">
            MODERN TOOLING
          </Typography>
          <Typography
            variant="h1"
            as="h2"
            color="initial"
            fontWeight="black"
            letterSpacing="tighter"
          >
            CORE ENGINE SPECIFICATIONS
          </Typography>
        </Flex>

        {/* Its own layout grid, edge to edge: the hairlines are its background showing through */}
        <HairlineGrid span="full" layout={{ margin: 0 }} gap={0.125}>
          {specs.map(({ name, icon }) => (
            <EngineTile
              key={name}
              span={2}
              elevation={0}
              bg="primary"
              aspectRatio={1}
              p={4}
              gap={3}
              alignItems="center"
              justifyContent="center"
              transition="background-color 0.2s ease"
            >
              <Icon name={icon} color="initial" size="2rem" />
              <Typography
                variant="caption"
                color="initial"
                fontWeight="bold"
                letterSpacing="widest"
                textTransform="uppercase"
                align="center"
              >
                {name}
              </Typography>
            </EngineTile>
          ))}
        </HairlineGrid>
      </Grid>
    </View>
  )
}
