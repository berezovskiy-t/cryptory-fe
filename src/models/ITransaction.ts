export enum TransactionType {
  BUY = 'BUY',
  SELL = 'SELL',
}

export interface ITransaction {
  id: number
  coinId: number
  transactionType: TransactionType
  quantity: number
  pricePerCoin: number
  transactionDate: string
  createdAt: string
  updatedAt: string
}
