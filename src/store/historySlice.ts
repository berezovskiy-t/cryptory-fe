import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import type { RootState } from './store'

import { fetchCoinHistory } from '@/services/coinService'
import type { HistoryInterval } from '@/models/HistoryInterval'

interface HistoryData {
  data: [number, number][]
  isLoading: boolean
  isFetched: boolean
  error: string | null
}

interface HistoryState {
  [cacheKey: string]: HistoryData
}

const initialState: HistoryState = {}

const initialHistoryData: HistoryData = {
  data: [],
  isLoading: false,
  isFetched: false,
  error: null,
}

interface FetchHistoryArgs {
  apiId: string
  interval: HistoryInterval
  limit: number
}

const getCacheKey = (args: FetchHistoryArgs) =>
  `${args.apiId}-${args.interval}-${args.limit}`

export const fetchHistoryForCoin = createAsyncThunk<
  [number, number][],
  FetchHistoryArgs,
  { state: RootState }
>('history/fetchForCoin', async (args, { getState }) => {
  const cacheKey = getCacheKey(args)
  const state = getState() as RootState
  const cachedData = state.history[cacheKey]
  if (cachedData?.data?.length > 0) {
    return cachedData.data
  }
  const response = await fetchCoinHistory(args.apiId, args.interval, args.limit)
  return response.data
})

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistoryForCoin.pending, (state, action) => {
        const cacheKey = getCacheKey(action.meta.arg)
        state[cacheKey] = {
          ...(state[cacheKey] || initialHistoryData),
          isLoading: true,
        }
      })
      .addCase(fetchHistoryForCoin.fulfilled, (state, action) => {
        const cacheKey = getCacheKey(action.meta.arg)
        state[cacheKey] = {
          ...state[cacheKey],
          isLoading: false,
          isFetched: true,
          data: action.payload,
        }
      })
      .addCase(fetchHistoryForCoin.rejected, (state, action) => {
        const cacheKey = getCacheKey(action.meta.arg)
        state[cacheKey] = {
          ...state[cacheKey],
          isLoading: false,
          isFetched: true,
          error: action.error.message || 'Failed to fetch history',
        }
      })
  },
})

export default historySlice.reducer
