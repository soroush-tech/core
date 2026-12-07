import { styled } from '@gild-ui/react/styled'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { alpha } from '@gild-ui/react/css'

const Divider = styled(View, { label: 'Divider' })`
  height: 1px;
  flex: 1;
  background-color: ${({ theme }) => alpha(theme.border.primary, 0.3)};
`

export interface HeadlineProps {
  title: string
}

export function Headline({ title }: Readonly<HeadlineProps>) {
  return (
    <Flex flexDirection="row" alignItems="center" gap={3} mb={5}>
      <Typography variant="h3" as="h2" letterSpacing="tighter" color="initial">
        {title}
      </Typography>
      <Divider />
    </Flex>
  )
}
