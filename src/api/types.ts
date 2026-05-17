export type DadataPartyResponse = {
  suggestions: Array<{
    value: string
    data: {
      name: {
        full_with_opf: string
      }
      address: {
        value: string
      }
      kpp: string
      ogrn: string
      okved: string
      inn: string
    }
  }>
}
