export interface ICoin {
  id: number
  apiId: string
  rank: number
  symbol: string
  name: string
  maxSupply: number | null
  explorerUrl: string | null
  imageUrl: string | null
}
