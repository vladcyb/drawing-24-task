import type { Control, FormState } from 'react-hook-form'

import { FormInput } from '../FormInput'
import type { FormType } from '../types'

type Props = {
  control: Control<FormType>
  formState: FormState<FormType>
}

export const Inn = ({ control, formState }: Props) => (
  <FormInput
    control={control}
    formState={formState}
    name="inn"
    placeholder="ИНН"
    maxLength={12}
    normalize={(value) => {
      return value.replace(/\D+/g, '')
    }}
  />
)
