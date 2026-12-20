import type { ReactNode } from 'react'
import { Flex, type FlexProps } from '@gild-ui/react/Flex'

export interface CardRowProps {
  /** The space below the row. Default: 4. */
  mb?: FlexProps['mb']
  children: ReactNode
}

/**
 * A row of showcase cards on the design system page. The cards stack until md, then sit side by
 * side and wrap when they don't fit. A stacked row must not wrap, or each card is only as wide as
 * its content.
 */
export function CardRow({ mb = 4, children }: Readonly<CardRowProps>) {
  return (
    <Flex
      flexDirection={['column', null, 'row']}
      flexWrap={['nowrap', null, 'wrap']}
      gap={4}
      mb={mb}
    >
      {children}
    </Flex>
  )
}
