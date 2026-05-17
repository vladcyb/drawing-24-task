import { createEffect, createStore } from 'effector'

import { api } from '../api'

export type CompanyData = {
  pending: boolean
  data?: {
    name: string
    address: string
    kpp: string
    ogrn: string
    okved: string
  }
  fetched: boolean
}

let abortController: AbortController | null = null

const getCompanyDataFx = createEffect(async (inn: string) => {
  abortController?.abort()

  const controller = new AbortController()
  abortController = controller

  const { data } = await api.getCompanyData(inn, controller.signal)
  const suggestion = data.suggestions[0]

  if (!suggestion) {
    return null
  }

  return {
    inn,
    name: suggestion.data.name.full_with_opf,
    address: suggestion.data.address.value,
    kpp: suggestion.data.kpp,
    ogrn: suggestion.data.ogrn,
    okved: suggestion.data.okved,
  }
})

const $companyStore = createStore<CompanyData | null>(null)

$companyStore
  .on(getCompanyDataFx, () => ({
    pending: true,
    fetched: true,
  }))
  .on(getCompanyDataFx.doneData, (_, data) => ({
    pending: false,
    data,
    fetched: true,
  }))

export { $companyStore, getCompanyDataFx }
