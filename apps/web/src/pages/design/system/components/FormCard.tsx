import { useForm } from '@tanstack/react-form'
import { DESIGN_SYSTEM_DOCS_URL } from 'src/pages/design/system/const'
import { Button } from '@gild-ui/react/Button'
import { Card } from '@gild-ui/react/Card'
import { Flex } from '@gild-ui/react/Flex'
import { Form } from '@gild-ui/react/Form'
import { FormControl } from '@gild-ui/react/FormControl'
import { FormHelperText } from '@gild-ui/react/FormHelperText'
import { FormLabel } from '@gild-ui/react/FormLabel'
import { MenuItem } from '@gild-ui/react/MenuItem'
import { NumberInput } from '@gild-ui/react/NumberInput'
import { Select } from '@gild-ui/react/Select'
import { TextInput } from '@gild-ui/react/TextInput'
import { View } from '@gild-ui/react/View'
import { Field } from 'src/common/Field'
import { CardTitle } from './CardTitle'

export function FormCard() {
  const form = useForm({ defaultValues: { callsign: '' } })

  return (
    <Card
      elevation={0}
      bg="paper"
      p={5}
      flex={1}
      variant="bracketBox"
      title={<CardTitle title="FORM" docsHref={`${DESIGN_SYSTEM_DOCS_URL}/components/form/`} />}
      caption="Form provides field-wide defaults via context; Field bridges to TanStack Form and composes FormControl, FormLabel, and FormHelperText - shown standalone below in the error state."
    >
      <Form
        data-testid="form-demo"
        noValidate
        textColor="initial"
        onSubmit={(event) => {
          event.preventDefault()
          form.handleSubmit()
        }}
      >
        <Flex flexDirection="column" gap={5}>
          <Field
            form={form}
            name="callsign"
            label="CALLSIGN"
            helperText="Visible on the public roster."
            required
            fullWidth
          >
            <TextInput variant="underline" placeholder="e.g. NIGHTHAWK" />
          </Field>
          <FormControl fullWidth>
            <FormLabel>CHANNEL</FormLabel>
            <Select variant="outlined" placeholder="SELECT_CHANNEL">
              <MenuItem value="alpha">Alpha</MenuItem>
              <MenuItem value="bravo">Bravo</MenuItem>
              <MenuItem value="cipher">Cipher</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <FormLabel>RETRY_LIMIT</FormLabel>
            <NumberInput
              variant="outlined"
              defaultValue={3}
              min={0}
              max={10}
              incrementLabel="Increase retry limit"
              decrementLabel="Decrease retry limit"
            />
            <FormHelperText>Between 0 and 10 attempts.</FormHelperText>
          </FormControl>
          <FormControl error fullWidth>
            <FormLabel>ACCESS_CODE</FormLabel>
            <TextInput variant="outlined" placeholder="****" />
            <FormHelperText>ERR_INVALID_CODE - request a new code.</FormHelperText>
          </FormControl>
          <View>
            <Button type="submit" variant="contained" size="md">
              SUBMIT
            </Button>
          </View>
        </Flex>
      </Form>
    </Card>
  )
}
