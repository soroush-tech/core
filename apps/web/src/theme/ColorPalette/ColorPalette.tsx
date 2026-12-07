import { useMemo } from 'react'
import { css } from '@gild-ui/react/css'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { luminance } from '@gild-ui/core/utils'
import { Color } from './Color'

interface ColorPaletteProps {
  name: string
  palette: Record<string | number, string>
}

export function ColorPalette({ name, palette }: Readonly<ColorPaletteProps>) {
  const contrastText = luminance(palette.base) > 0.5 ? '#000000' : '#ffffff'
  // The colours are data, not theme tokens: entries made once per palette.
  const swatch = useMemo(() => css({ backgroundColor: palette.base }), [palette.base])
  const label = useMemo(() => css({ color: contrastText }), [contrastText])

  return (
    <View borderRadius="md" overflow="hidden" width={288}>
      <Flex
        flexDirection="row"
        justifyContent="space-between"
        alignItems="flex-start"
        p={2}
        height="96px"
        style={swatch}
      >
        <Typography fontWeight="bold" variant="overline" style={label}>
          {name}
        </Typography>
        <Typography variant="caption" fontFamily="mono" style={label}>
          {palette.base}
        </Typography>
      </Flex>
      <Flex flexDirection="row">
        {Object.entries(palette).map(([key, value]) => {
          if (key === 'base') return
          return <Color key={key} flex="1" color={value} height="48px" />
        })}
      </Flex>
    </View>
  )
}
