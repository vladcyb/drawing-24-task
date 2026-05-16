import { Button } from 'antd'
import clsx from 'clsx'

import { useRegisterForm } from './useRegisterForm'
import { FormInput } from './FormInput'
import { Phone } from './Phone'
import { Inn } from './Inn'
import type { FormType } from './types'

import styles from './styles.module.scss'

type Props = {
  className?: string
}

export const Form = ({ className }: Props) => {
  const { handleSubmit, control, formState } = useRegisterForm()

  const onSubmit = (data: FormType) => {
    console.log(data)
  }

  return (
    <form
      className={clsx(styles.form, className)}
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormInput
        control={control}
        formState={formState}
        name="name"
        placeholder="Имя контактного лица"
      />
      <FormInput
        control={control}
        formState={formState}
        name="email"
        placeholder="Email"
      />
      <FormInput
        control={control}
        formState={formState}
        name="password"
        placeholder="Пароль"
        type="password"
      />
      <Phone control={control} formState={formState} />
      <Inn control={control} formState={formState} />
      <Button type="primary" htmlType="submit" block>
        Присоединиться
      </Button>
    </form>
  )
}
