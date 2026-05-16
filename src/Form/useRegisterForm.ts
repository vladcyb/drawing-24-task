import { useForm } from 'react-hook-form'
import type { FormType } from './types'

export const useRegisterForm = () =>
  useForm<FormType>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: '',
      inn: '',
    },
  })
