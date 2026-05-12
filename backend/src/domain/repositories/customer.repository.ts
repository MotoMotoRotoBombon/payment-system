import type { Customer } from '../entities/index.js'

export interface CustomerRepository {
  findById(id: string): Promise<Customer | null>
  findByMerchantAndEmail(merchantId: string, email: string): Promise<Customer | null>
  findByMerchant(merchantId: string): Promise<Customer[]>
  save(customer: Customer): Promise<Customer>
  update(customer: Customer): Promise<Customer>
  delete(id: string): Promise<void>
}
