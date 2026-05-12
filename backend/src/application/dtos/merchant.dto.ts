export interface MerchantOutput {
  id: string
  name: string
  email: string
  apiKey: string
  status: string
  createdAt: string
  updatedAt: string
}

export interface CreateMerchantInput {
  name: string
  email: string
}

export interface MerchantListOutput {
  merchants: MerchantOutput[]
  total: number
}
