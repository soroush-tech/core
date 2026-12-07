import { useMemo } from 'react'
import { css } from '@gild-ui/react/css'
import { Flex, type FlexProps } from '@gild-ui/react/Flex'

interface ColorProps extends Omit<FlexProps, 'color'> {
  color: string
}

export function Color({ color, ...rest }: Readonly<ColorProps>) {
  // The colour is data, not a theme token: one entry per colour, made once.
  const fill = useMemo(() => css({ backgroundColor: color }), [color])
  return <Flex {...rest} style={fill} title={color} />
}
