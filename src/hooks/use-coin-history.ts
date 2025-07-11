import { useEffect, useMemo } from 'react'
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

  const cacheKey = useMemo(
    () => `${apiId}-${interval}-${limit || ''}`,
    [apiId, interval, limit],
  )
  const coinHistoryData = useSelector(
    (state: RootState) => state.history[cacheKey],
  )

  useEffect(() => {
    const isFetched = coinHistoryData?.isFetched
    const isLoading = coinHistoryData?.isLoading

    if (!isFetched && !isLoading) {
      dispatch(
        fetchHistoryForCoin({
          apiId,
          interval,
          limit,
        }),
      )
    }
  }, [apiId, dispatch, cacheKey, interval, limit, coinHistoryData])

  return {
    data: coinHistoryData?.data || [],
    isLoading: coinHistoryData?.isLoading ?? true,
    error: coinHistoryData?.error || null,
  }
}
