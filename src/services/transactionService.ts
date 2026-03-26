import type { AxiosResponse } from 'axios'

import { $mainApi } from '@/api'
import type { ITransaction, TransactionType } from '@/models/ITransaction'

/* eslint-disable @typescript-eslint/naming-convention */
export interface CreateTransactionDto {
  coinId: number
  transaction_type: TransactionType
  quantity: number
  price_per_coin: number
  transaction_date: string
}

export const fetchTransactions = async (): Promise<
  AxiosResponse<ITransaction[]>
> => {
  return $mainApi.get('/transactions')
}

export const createTransaction = async (
  data: Omit<ITransaction, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<AxiosResponse<ITransaction>> => {
  /* eslint-disable @typescript-eslint/naming-convention */
  const dto: CreateTransactionDto = {
    coinId: data.coinId,
    transaction_type: data.transactionType,
    quantity: data.quantity,
    price_per_coin: data.pricePerCoin,
    transaction_date: data.transactionDate,
  }
  return $mainApi.post('/transactions', dto)
}
