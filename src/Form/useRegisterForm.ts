import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useUnit } from 'effector-react'

import type { FormType } from './types'
import { $companyStore } from './companyStore'

const schema = z.object({
  name: z.string().min(1, 'Поле обязательно для заполнения'),
  email: z.email('Некорректный Email'),
  password: z.string().min(8, 'Введите не менее 8 символов'),
  phone: z
    .string()
    .refine(
      (value) => value.replace(/\D+/g, '').length === 11,
      'Введите телефон'
    ),
  inn: z
    .string()
    .refine(
      (value) => value.length === 10 || value.length === 12,
      'ИНН должен состоять из 10-ти или 12-ти цифр'
    ),
  policy: z.boolean().refine((value) => value, 'Необходимо принять условия'),
})

export const useRegisterForm = () => {
  const companyStore = useUnit($companyStore)

  const rhf = useForm<FormType>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: '',
      inn: '',
      policy: false,
    },
    resolver: zodResolver(schema),
  })

  const inn = useWatch({ control: rhf.control, name: 'inn' })

  const getInnError = () => {
    if (inn.length < 10) {
      return null
    }

    if (companyStore?.fail) {
      return 'Ошибка при получении данных'
    }

    if (!companyStore?.fetched) {
      return null
    }

    if (!companyStore?.data) {
      return 'Компания не найдена'
    }

    return null
  }

  return { rhf, getInnError, companyStore }
}
