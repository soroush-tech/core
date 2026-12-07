import { styled } from '@gild-ui/react/styled'
import { Flex, type FlexProps } from '@gild-ui/react/Flex'
import { Typography, type TypographyProps } from '@gild-ui/react/Typography'

// palette.primary.main is not in theme.background scale
const EyebrowRule = styled('span', { label: 'EyebrowRule' })`
  display: block;
  width: 48px;
  height: 2px;
  background-color: ${({ theme }) => theme.palette.primary.main};
  flex-shrink: 0;
`

export interface EyebrowProps extends FlexProps {
  typographyProps?: TypographyProps
}

export function Eyebrow({ children, typographyProps = {}, ...props }: Readonly<EyebrowProps>) {
  return (
    <Flex flexDirection="row" alignItems="center" gap={2} {...props}>
      <EyebrowRule />
      <Typography
        variant="caption"
        color="primary"
        fontFamily="mono"
        letterSpacing="widest"
        textTransform="uppercase"
        m={0}
        {...typographyProps}
      >
        {children}
      </Typography>
    </Flex>
  )
}
