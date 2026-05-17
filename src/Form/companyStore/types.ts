export type CompanyData = {
  name: string
  address: string
  kpp: string
  ogrn: string
  okved: string
  inn: string
}

export type CompanyState = {
  pending: boolean
  fetched: boolean
  fail: boolean
  data?: CompanyData | null
}
