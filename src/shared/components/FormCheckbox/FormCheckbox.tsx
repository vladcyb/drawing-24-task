import { Form as AntdForm, Checkbox } from 'antd'
import type { PropsWithChildren } from 'react'
import {
  Controller,
  type Control,
  type FormState,
  type Path,
} from 'react-hook-form'

type Props<T extends Record<string, unknown>> = {
  control: Control<T>
  formState: FormState<T>
  name: Path<T>
  errorMessage?: string | null
}

export const FormCheckbox = <T extends Record<string, unknown>>({
  formState,
  name,
  control,
  children,
  ...props
}: PropsWithChildren<Props<T>>) => {
  const errorMessage =
    (formState.errors[name]?.message as string | null) ?? props.errorMessage

  return (
    <AntdForm.Item
      help={errorMessage}
      validateStatus={errorMessage ? 'error' : 'success'}
    >
      <Controller
        control={control}
        name={name}
        render={({ field: { value, ...field } }) => (
          <Checkbox {...field} checked={value as boolean}>
            {children}
          </Checkbox>
        )}
      />
    </AntdForm.Item>
  )
}
