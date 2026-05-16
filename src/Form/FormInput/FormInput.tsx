import { Form as AntdForm, Input, type InputRef } from 'antd'
import {
  Controller,
  type Control,
  type ControllerProps,
  type FormState,
} from 'react-hook-form'
import type { FormType } from '../types'

type Props = {
  control: Control<FormType>
  formState: FormState<FormType>
  name: keyof FormType
  placeholder: string
  normalize?: (value: string) => string
  ref?: React.RefObject<InputRef | null>
  maxLength?: number
} & Pick<ControllerProps<FormType>, 'rules'>

export const FormInput = ({
  control,
  formState,
  name,
  placeholder,
  rules,
  ref,
  normalize,
  maxLength,
}: Props) => {
  const errorMessage = formState.errors[name]?.message

  return (
    <AntdForm.Item
      help={errorMessage}
      validateStatus={errorMessage ? 'error' : 'success'}
    >
      <Controller
        control={control}
        name={name}
        render={({ field }) => {
          const { onChange, ...fieldProps } = field
          return (
            <Input
              placeholder={placeholder}
              {...fieldProps}
              onChange={(e) => {
                if (normalize) {
                  e.target.value = normalize(e.target.value)
                }

                onChange(e)
              }}
              ref={ref}
              maxLength={maxLength}
            />
          )
        }}
        rules={rules}
      />
    </AntdForm.Item>
  )
}
