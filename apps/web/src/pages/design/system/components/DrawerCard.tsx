import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Drawer, type DrawerAnchor } from '@gild-ui/react/Drawer'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { CardTitle } from './CardTitle'

const ANCHORS: DrawerAnchor[] = ['left', 'right', 'top', 'bottom']

export function DrawerCard() {
  const [anchor, setAnchor] = useState<DrawerAnchor | null>(null)

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="DRAWER" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/drawer/`} />}
      caption="A temporary panel that slides in from a screen edge, built on Modal - portal, backdrop, focus trap, scroll lock, and Escape/backdrop-click close are inherited."
    >
      <Flex flexDirection="row" gap={2} flexWrap="wrap">
        {ANCHORS.map((edge) => (
          <Button
            key={edge}
            variant="outlined"
            color="primary"
            size="sm"
            onClick={() => setAnchor(edge)}
          >
            {edge.toUpperCase()}
          </Button>
        ))}
      </Flex>
      <Drawer
        id="drawer-card-demo"
        isOpen={anchor !== null}
        onClose={() => setAnchor(null)}
        anchor={anchor ?? 'left'}
      >
        <View p={5} minWidth="240px">
          <Typography variant="overline" color="primary" fontFamily="mono" display="block" mb={2}>
            DRAWER_{(anchor ?? 'left').toUpperCase()}
          </Typography>
          <Typography variant="caption" color="secondary" fontFamily="mono">
            Press Escape or click the backdrop to close.
          </Typography>
        </View>
      </Drawer>
    </Card>
  )
}
