import { Button } from 'antd'
import clsx from 'clsx'
import { useUnit } from 'effector-react'

import { useRegisterForm } from './useRegisterForm'
import { FormInput } from './FormInput'
import { Phone } from './Phone'
import { Inn } from './Inn'
import { $companyStore } from './companyStore'
import type { FormType } from './types'

import styles from './styles.module.scss'

type Props = {
  className?: string
}

export const Form = ({ className }: Props) => {
  const { handleSubmit, control, formState } = useRegisterForm()

  const companyStore = useUnit($companyStore)

  const normalizeData = (data: FormType) => {
    return {
      ...data,
      phone: data.phone.replace(/\D+/g, ''),
    }
  }

  const onSubmit = (data: FormType) => {
    console.table({
      ...normalizeData(data),
      ...companyStore.data,
    })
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
      <Button
        type="primary"
        htmlType="submit"
        block
        disabled={Object.keys(formState.errors).length > 0}
      >
        Присоединиться
      </Button>
    </form>
  )
}
