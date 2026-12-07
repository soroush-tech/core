import { useState } from 'react'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Chip } from '@gild-ui/react/Chip'
import { Flex } from '@gild-ui/react/Flex'
import { Icon } from '@gild-ui/react/Icon'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { CardTitle } from './CardTitle'

const TAGS = ['REACT', 'TYPESCRIPT', 'VITE']

function DemoLabel({ children }: Readonly<{ children: string }>) {
  return (
    <Typography
      variant="caption"
      color="secondary"
      opacity={0.5}
      display="block"
      fontFamily="mono"
      mb={2}
    >
      {children}
    </Typography>
  )
}

export function ChipCard() {
  const [isSelected, setIsSelected] = useState(false)
  const [tags, setTags] = useState(TAGS)

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="CHIP" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/chip/`} />}
      caption="A compact tag. Given onClick it becomes one button; given onDelete it shows a named delete control and also deletes on Backspace and Delete."
    >
      <Flex flexDirection="column" gap={5}>
        <View>
          <DemoLabel>STATIC</DemoLabel>
          <Flex flexDirection="row" gap={2} flexWrap="wrap">
            <Chip label="DEFAULT" />
            <Chip label="PRIMARY" color="primary" />
            <Chip label="OUTLINED" variant="outlined" />
            <Chip label="CODE" icon={<Icon name="code" color="inherit" size="sm" />} />
          </Flex>
        </View>
        <View>
          <DemoLabel>CLICKABLE</DemoLabel>
          <Chip
            label={isSelected ? 'SELECTED' : 'SELECT_ME'}
            color={isSelected ? 'primary' : 'default'}
            variant={isSelected ? 'contained' : 'outlined'}
            onClick={() => setIsSelected((selected) => !selected)}
          />
        </View>
        <View>
          <DemoLabel>DELETABLE</DemoLabel>
          <Flex flexDirection="row" gap={2} flexWrap="wrap" alignItems="center">
            {tags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                variant="outlined"
                onDelete={() => setTags((current) => current.filter((item) => item !== tag))}
                deleteLabel={`Remove ${tag}`}
              />
            ))}
            {tags.length === 0 && (
              <Button variant="text" color="primary" size="sm" onClick={() => setTags(TAGS)}>
                RESET_TAGS
              </Button>
            )}
          </Flex>
        </View>
      </Flex>
    </Card>
  )
}
