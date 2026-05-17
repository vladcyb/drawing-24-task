export type CompanyData = {
  name: string
  address: string
  kpp: string
  ogrn: string
  okved: string
}

export type CompanyState = {
  pending: boolean
  fetched: boolean
  data?: CompanyData | null
}
