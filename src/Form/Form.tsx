import clsx from 'clsx'
import { Button, Checkbox, Form as AntdForm, message } from 'antd'
import { Controller } from 'react-hook-form'

import { useRegisterForm } from './useRegisterForm'
import { FormInput } from '../shared/components/FormInput'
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
    rhfForm: { handleSubmit, control, formState, getValues },
    getInnError,
    companyStore,
  } = useRegisterForm()

  const normalizeData = (data: FormType) => {
    return {
      ...data,
      phone: data.phone.replace(/\D+/g, ''),
    }
  }

  const onSubmit = (data: FormType) => {
    if (
      getInnError() ||
      companyStore?.pending ||
      !isDataReady(companyStore, getValues('inn'))
    ) {
      return
    }

    console.table({
      ...normalizeData(data),
      ...companyStore.data,
    })

    message.success('Заявка успешно отправлена')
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
      <AntdForm.Item
        help={formState.errors['policy']?.message}
        validateStatus={
          formState.errors['policy']?.message ? 'error' : 'success'
        }
      >
        <Controller
          control={control}
          name="policy"
          render={({ field: { value, ...field } }) => (
            <Checkbox
              className={styles.policyCheckbox}
              {...field}
              checked={value}
            >
              Я принимаю политику
            </Checkbox>
          )}
        />
      </AntdForm.Item>
    </form>
  )
}
