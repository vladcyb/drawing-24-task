import clsx from 'clsx'
import { useWatch, type Control, type FormState } from 'react-hook-form'
import { useEffect } from 'react'
import { useDebounce } from 'use-debounce'
import { useUnit } from 'effector-react'
import { Spin } from 'antd'

import { FormInput } from '../FormInput'
import type { FormType } from '../types'
import { $companyStore, getCompanyDataFx } from '../companyStore'

import styles from './styles.module.scss'

type Props = {
  control: Control<FormType>
  formState: FormState<FormType>
}

export const Inn = ({ control, formState }: Props) => {
  const inn = useWatch({ control, name: 'inn' })

  const [debouncedInn] = useDebounce(inn, 200)

  const [companyStore, getCompanyData] = useUnit([
    $companyStore,
    getCompanyDataFx,
  ])

  useEffect(() => {
    if (debouncedInn.length === 10 || debouncedInn.length === 12) {
      getCompanyData(debouncedInn)
    }
  }, [debouncedInn, getCompanyData])

  const getErrorMessage = () => {
    if (companyStore?.pending || !companyStore?.fetched) {
      return null
    }

    if (!companyStore?.data && formState.dirtyFields.inn) {
      return 'Компания не найдена'
    }
  }

  return (
    <div className={styles.inn}>
      <FormInput
        control={control}
        formState={formState}
        name="inn"
        placeholder="ИНН"
        maxLength={12}
        normalize={(value) => {
          return value.replace(/\D+/g, '')
        }}
        errorMessage={getErrorMessage()}
      />
      <Spin
        className={clsx(
          styles.spin,
          companyStore?.pending && styles.spinLoading
        )}
      />
    </div>
  )
}
