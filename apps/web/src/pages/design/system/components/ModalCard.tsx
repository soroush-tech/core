import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { Modal } from '@gild-ui/react/Modal'
import { Paper } from '@gild-ui/react/Paper'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

export function ModalCard() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="MODAL" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/modal/`} />}
      caption="The low-level overlay primitive - portals its content, dims the page with a Backdrop, traps focus, locks body scroll, and closes on Escape or backdrop click."
    >
      <Flex flexDirection="row">
        <Button variant="outlined" color="primary" size="sm" onClick={() => setIsOpen(true)}>
          OPEN_MODAL
        </Button>
      </Flex>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <Paper
          role="dialog"
          aria-modal="true"
          aria-label="Modal demo"
          elevation={16}
          p={5}
          maxWidth="420px"
        >
          <Typography variant="overline" color="primary" fontFamily="mono" display="block" mb={2}>
            MODAL_DIALOG
          </Typography>
          <Typography variant="caption" color="secondary" fontFamily="mono" display="block" mb={4}>
            Focus is trapped here and the page behind is inert until this closes.
          </Typography>
          <Flex flexDirection="row" justifyContent="flex-end">
            <Button variant="contained" color="primary" size="sm" onClick={() => setIsOpen(false)}>
              CLOSE
            </Button>
          </Flex>
        </Paper>
      </Modal>
    </Card>
  )
}
