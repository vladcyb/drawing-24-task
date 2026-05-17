import { Button } from 'antd'
import clsx from 'clsx'
import { useWatch } from 'react-hook-form'

import { useRegisterForm } from './useRegisterForm'
import { FormInput } from './FormInput'
import { Phone } from './Phone'
import { Inn } from './Inn'
import type { FormType } from './types'
import { isDataReady } from './companyStore'

import styles from './styles.module.scss'

type Props = {
  className?: string
}

export const Form = ({ className }: Props) => {
  const {
    rhfForm: { handleSubmit, control, formState },
    getInnError,
    companyStore,
  } = useRegisterForm()

  const normalizeData = (data: FormType) => {
    return {
      ...data,
      phone: data.phone.replace(/\D+/g, ''),
    }
  }

  const inn = useWatch({ control, name: 'inn' })

  const onSubmit = (data: FormType) => {
    if (
      getInnError() ||
      companyStore?.pending ||
      !isDataReady(companyStore, inn)
    ) {
      return
    }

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
      <Inn control={control} formState={formState} getError={getInnError} />
      <Button
        type="primary"
        htmlType="submit"
        block
        disabled={
          Object.keys(formState.errors).length > 0 ||
          Boolean(getInnError()) ||
          companyStore?.pending
        }
      >
        Присоединиться
      </Button>
    </form>
  )
}
