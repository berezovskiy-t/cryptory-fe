import type { AxiosResponse } from 'axios'

import { $mainApi } from '@/api'
import type { ICoin } from '@/models/ICoin'
import type { HistoryInterval } from '@/models/HistoryInterval'

export type HistoryPoint = [number, number]

export const fetchAllCoins = async (): Promise<AxiosResponse<ICoin[]>> => {
  return $mainApi.get('/coins')
}

export const fetchCoinByApiId = async (
  apiId: string,
): Promise<AxiosResponse<ICoin>> => {
  return $mainApi.get(`/coins/${apiId}`)
}

export const fetchCoinHistory = async (
  apiId: string,
  interval: HistoryInterval,
  limit: number,
): Promise<AxiosResponse<HistoryPoint[]>> => {
  return $mainApi.get(`/coins/${apiId}/history`, {
    params: {
      interval,
      limit,
    },
  })
}
