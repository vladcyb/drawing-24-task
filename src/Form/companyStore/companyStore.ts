import { createEffect, createStore } from 'effector'

import type { CompanyData, CompanyState } from './types'
import { api } from '../../api'

let abortController: AbortController | null = null

export const isDataReady = (companyStore: CompanyState, inn: string) => {
  return companyStore.data?.inn === inn
}

const getCompanyDataFx = createEffect(
  async (inn: string): Promise<CompanyData | null> => {
    abortController?.abort()

    const controller = new AbortController()
    abortController = controller

    const { data } = await api.getCompanyData(inn, controller.signal)
    const suggestion = data.suggestions[0]

    if (!suggestion) {
      return null
    }

    return {
      name: suggestion.data.name.full_with_opf,
      address: suggestion.data.address.value,
      kpp: suggestion.data.kpp,
      ogrn: suggestion.data.ogrn,
      okved: suggestion.data.okved,
      inn: suggestion.data.inn,
    }
  }
)

const $companyStore = createStore<CompanyState>({
  pending: false,
  fetched: false,
  fail: false,
})

$companyStore
  .on(getCompanyDataFx, () => ({
    pending: true,
    fetched: false,
    fail: false,
  }))
  .on(getCompanyDataFx.doneData, (_, data) => ({
    pending: false,
    fetched: true,
    data,
    fail: false,
  }))
  .on(getCompanyDataFx.fail, () => ({
    pending: false,
    fetched: false,
    fail: true,
  }))

export { $companyStore, getCompanyDataFx }
