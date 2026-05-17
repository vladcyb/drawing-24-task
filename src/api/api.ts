import axios from 'axios'

import type { DadataPartyResponse } from './types'

export const axiosInstance = axios.create({
  baseURL: 'https://suggestions.dadata.ru/suggestions/api/4_1',
  headers: {
    Authorization: `Token ${import.meta.env.VITE_DADATA_TOKEN}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

class Api {
  getCompanyData(inn: string, signal?: AbortSignal) {
    return axiosInstance.post<DadataPartyResponse>(
      '/rs/findById/party',
      { query: inn },
      { signal }
    )
  }
}

export const api = new Api()
