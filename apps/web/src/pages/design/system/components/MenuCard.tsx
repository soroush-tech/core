import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { ContextMenu, Menu, MenuDivider } from '@gild-ui/react/Menu'
import { MenuItem } from '@gild-ui/react/MenuItem'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

export function MenuCard() {
  const [lastCommand, setLastCommand] = useState<string | number>('NONE')

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="MENU" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/menu/`} />}
      caption="A trigger and the list of commands it opens, without trapping focus. ContextMenu opens the same list at the pointer on a right-click, or on Shift+F10."
    >
      <Flex flexDirection={['column', 'row']} gap={4} alignItems={['stretch', 'center']}>
        <Menu
          trigger={
            <Button variant="outlined" color="primary" size="sm">
              OPEN_MENU
            </Button>
          }
          onSelect={setLastCommand}
        >
          <MenuItem value="DEPLOY">Deploy</MenuItem>
          <MenuItem value="ROLLBACK">Roll back</MenuItem>
          <MenuDivider />
          <MenuItem value="ARCHIVE" disabled>
            Archive
          </MenuItem>
        </Menu>
        <ContextMenu
          aria-label="Canvas actions"
          onSelect={setLastCommand}
          target={
            <Flex
              tabIndex={0}
              flex="1"
              p={3}
              borderWidth="thin"
              borderStyle="dashed"
              borderColor="light"
              borderRadius="md"
            >
              <Typography variant="caption" color="secondary" fontFamily="mono">
                RIGHT_CLICK_HERE
              </Typography>
            </Flex>
          }
        >
          <MenuItem value="COPY">Copy</MenuItem>
          <MenuItem value="PASTE">Paste</MenuItem>
        </ContextMenu>
      </Flex>
      <Typography variant="caption" color="secondary" fontFamily="mono" display="block" mt={3}>
        LAST_COMMAND: {lastCommand}
      </Typography>
    </Card>
  )
}
