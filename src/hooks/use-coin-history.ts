import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import type { AppDispatch, RootState } from '@/store/store'
import { fetchHistoryForCoin } from '@/store/historySlice'
import type { HistoryInterval } from '@/models/HistoryInterval'

interface UseCoinHistoryParams {
  apiId: string
  interval: HistoryInterval
  limit: number
}

export function useCoinHistory({
  apiId,
  interval,
  limit,
}: UseCoinHistoryParams) {
  const dispatch: AppDispatch = useDispatch()

  const coinHistory = useSelector(
    (state: RootState) => state.history.histories[apiId],
  )

  const cacheKey = `${interval}-${limit}`

  const { data, isLoading, error } = coinHistory?.[cacheKey] || {
    data: [],
    isLoading: false,
    error: null,
  }

  useEffect(() => {
    const isDataAvailable = coinHistory?.[cacheKey]?.data?.length > 0
    if (!isDataAvailable && !isLoading) {
      dispatch(
        fetchHistoryForCoin({
          apiId,
          interval,
          limit,
        }),
      )
    }
  }, [apiId, dispatch, coinHistory, cacheKey, interval, limit, isLoading])

  return { data, isLoading, error }
}
