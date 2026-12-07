import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { MenuItem } from '@gild-ui/react/MenuItem'
import { NativeSelect } from '@gild-ui/react/NativeSelect'
import { Select } from '@gild-ui/react/Select'
import { Typography } from '@gild-ui/react/Typography'
import { CardTitle } from './CardTitle'

const PLATFORMS = [
  { label: 'Web', value: 'web' },
  { label: 'Android', value: 'android' },
  { label: 'iOS', value: 'ios' },
]

export function SelectCard() {
  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="SELECT" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/select/`} />}
      caption="Select renders a combobox trigger with a themeable portaled listbox of MenuItem options. NativeSelect is the real-<select> counterpart with the same Form/FormControl integration."
    >
      <Flex flexDirection={['column', 'row']} gap={5}>
        <Flex flex="1">
          <Typography
            variant="caption"
            color="secondary"
            opacity={0.5}
            display="block"
            mb={2}
            fontFamily="mono"
          >
            CUSTOM_LISTBOX
          </Typography>
          <Select
            variant="outlined"
            placeholder="SELECT_PLATFORM"
            aria-label="custom platform select"
            fullWidth
          >
            {PLATFORMS.map(({ label, value }) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>
        </Flex>
        <Flex flex="1">
          <Typography
            variant="caption"
            color="secondary"
            opacity={0.5}
            display="block"
            mb={2}
            fontFamily="mono"
          >
            NATIVE_SELECT
          </Typography>
          <NativeSelect
            variant="outlined"
            placeholder="SELECT_PLATFORM"
            options={PLATFORMS}
            selectProps={{ 'aria-label': 'native platform select' }}
            fullWidth
          />
        </Flex>
      </Flex>
    </Card>
  )
}
