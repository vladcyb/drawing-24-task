import type { InputRef } from 'antd'
import { useRef } from 'react'
import type { Control, FormState } from 'react-hook-form'

import type { FormType } from '../types'
import { FormInput } from '../FormInput'

type Props = {
  control: Control<FormType>
  formState: FormState<FormType>
}

export const Phone = ({ control, formState }: Props) => {
  const inputRef = useRef<InputRef>(null)

  return (
    <FormInput
      control={control}
      formState={formState}
      ref={inputRef}
      name="phone"
      placeholder="Телефон"
      rules={{
        required: 'Поле обязательно для заполнения',
        validate: (value) => {
          if (value.replace(/\D+/g, '').length !== 11) {
            return 'Введите телефон полностью'
          }

          return true
        },
      }}
      normalize={(value) => {
        const phone = value.replace(/\D+/g, '').replace(/^8/, '7')

        if (phone[0] === '8') {
          return ''
        }

        const numberLength = 11

        let result = ''

        for (let i = 0; i < phone.length && i < numberLength; i++) {
          switch (i) {
            case 0:
              result += '+7 ('
              continue
            case 4:
              result += ') '
              break
            case 7:
              result += '-'
              break
            case 9:
              result += '-'
              break
            default:
              break
          }
          result += phone[i]
        }

        const newValue = result.padEnd(
          18,
          '+7 (___) ___-__-__'.slice(result.length)
        )
        const match = newValue.match(/.*\d/)
        if (match) {
          queueMicrotask(() =>
            inputRef.current?.setSelectionRange(
              match[0].length,
              match[0].length
            )
          )
        }

        return newValue
      }}
    />
  )
}
