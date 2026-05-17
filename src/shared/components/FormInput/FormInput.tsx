import { Form as AntdForm, Input, type InputRef } from 'antd'
import {
  Controller,
  type Control,
  type ControllerProps,
  type FormState,
  type Path,
} from 'react-hook-form'

type Props<T extends Record<string, unknown>> = {
  control: Control<T>
  formState: FormState<T>
  name: Path<T>
  placeholder: string
  normalize?: (value: string) => string
  ref?: React.RefObject<InputRef | null>
  maxLength?: number
  type?: 'text' | 'password'
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
  errorMessage?: string | null
} & Pick<ControllerProps<T>, 'rules'>

export const FormInput = <T extends Record<string, unknown>>({
  control,
  formState,
  name,
  placeholder,
  rules,
  ref,
  normalize,
  maxLength,
  type = 'text',
  inputMode,
  ...props
}: Props<T>) => {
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
        render={({ field }) => {
          const { onChange, value, ...fieldProps } = field

          return (
            <Input
              placeholder={placeholder}
              value={value as string}
              {...fieldProps}
              onChange={(e) => {
                if (normalize) {
                  e.target.value = normalize(e.target.value)
                }

                onChange(e)
              }}
              ref={ref}
              maxLength={maxLength}
              type={type}
              inputMode={inputMode}
            />
          )
        }}
        rules={rules}
      />
    </AntdForm.Item>
  )
}
