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
        rules={{ required: 'Поле обязательно для заполнения' }}
      />
      <FormInput
        control={control}
        formState={formState}
        name="email"
        placeholder="Email"
        rules={{ required: 'Поле обязательно для заполнения' }}
      />
      <FormInput
        control={control}
        formState={formState}
        name="password"
        placeholder="Пароль"
        rules={{
          required: 'Поле обязательно для заполнения',
          minLength: {
            value: 8,
            message: 'Пароль должен быть не менее 8 символов',
          },
        }}
      />
      <Phone control={control} formState={formState} />
      <Inn control={control} formState={formState} />
      <Button type="primary" htmlType="submit" block>
        Присоединиться
      </Button>
    </form>
  )
}
