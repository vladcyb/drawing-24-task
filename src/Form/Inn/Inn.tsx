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
    rules={{
      required: 'Поле обязательно для заполнения',
      validate: (value) => {
        if (value.length !== 10 && value.length !== 12) {
          return 'ИНН должен состоять из 10-ти или 12-ти цифр'
        }
        return true
      },
    }}
    maxLength={12}
  />
)
