import { type AxiosResponse } from 'axios'

import { $dataApi } from '@/api'
import type { ICoin } from '@/models/ICoin'

export const fetchAllCoins = async (): Promise<AxiosResponse<ICoin[]>> => {
  return $dataApi.get('/coins')
}
