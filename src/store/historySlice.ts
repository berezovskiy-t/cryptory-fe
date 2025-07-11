import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'

import { fetchCoinHistory, type HistoryPoint } from '@/services/coinService'
import type { HistoryInterval } from '@/models/HistoryInterval'

interface HistoryState {
  histories: {
    [apiId: string]: {
      [cacheKey: string]: {
        data: HistoryPoint[]
        isLoading: boolean
        error: string | null
      }
    }
  }
}

interface FetchHistoryParams {
  apiId: string
  interval: HistoryInterval
  limit: number
}

const initialState: HistoryState = {
  histories: {},
}

export const fetchHistoryForCoin = createAsyncThunk<
  { apiId: string; cacheKey: string; data: HistoryPoint[] },
  FetchHistoryParams,
  { rejectValue: string }
>('history/fetchHistoryForCoin', async (params, { rejectWithValue }) => {
  const { apiId, interval, limit } = params
  const cacheKey = `${interval}-${limit}`
  try {
    const response = await fetchCoinHistory(apiId, interval, limit)
    return { apiId, cacheKey, data: response.data }
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ||
        error.message ||
        'Failed to fetch history',
    )
  }
})

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistoryForCoin.pending, (state, action) => {
        const { apiId, interval, limit } = action.meta.arg
        const cacheKey = `${interval}-${limit}`
        if (!state.histories[apiId]) {
          state.histories[apiId] = {}
        }
        state.histories[apiId][cacheKey] = {
          ...(state.histories[apiId][cacheKey] || {}),
          isLoading: true,
          error: null,
        }
      })
      .addCase(
        fetchHistoryForCoin.fulfilled,
        (
          state,
          action: PayloadAction<{
            apiId: string
            cacheKey: string
            data: HistoryPoint[]
          }>,
        ) => {
          const { apiId, cacheKey, data } = action.payload
          state.histories[apiId][cacheKey] = {
            data,
            isLoading: false,
            error: null,
          }
        },
      )
      .addCase(fetchHistoryForCoin.rejected, (state, action) => {
        const { apiId, interval, limit } = action.meta.arg
        const cacheKey = `${interval}-${limit}`
        state.histories[apiId][cacheKey] = {
          data: state.histories[apiId]?.[cacheKey]?.data || [],
          isLoading: false,
          error: action.payload || 'An unknown error occurred',
        }
      })
  },
})

export default historySlice.reducer
