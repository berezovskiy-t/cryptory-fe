import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { fetchCoinByApiId } from '@/store/coinSlice'
import type { AppDispatch, RootState } from '@/store/store'

export function useCoinData(apiId?: string) {
  const dispatch: AppDispatch = useDispatch()
  const { coins, isLoading, error } = useSelector(
    (state: RootState) => state.coins,
  )

  const coin = coins.find((c) => c.apiId === apiId)

  useEffect(() => {
    if (!coin && apiId) {
      dispatch(fetchCoinByApiId(apiId))
    }
  }, [apiId, coin, dispatch])

  const isCoinLoading = isLoading && !coin

  return { coin, isLoading: isCoinLoading, error }
}
