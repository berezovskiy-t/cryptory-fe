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
      data: HistoryPoint[]
      isLoading: boolean
      error: string | null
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
  { apiId: string; data: HistoryPoint[] },
  FetchHistoryParams,
  { rejectValue: string }
>('history/fetchHistoryForCoin', async (params, { rejectWithValue }) => {
  const { apiId, interval, limit } = params
  try {
    const response = await fetchCoinHistory(apiId, interval, limit)
    return { apiId, data: response.data }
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
        const { apiId } = action.meta.arg
        state.histories[apiId] = {
          ...state.histories[apiId],
          isLoading: true,
          error: null,
        }
      })
      .addCase(
        fetchHistoryForCoin.fulfilled,
        (
          state,
          action: PayloadAction<{ apiId: string; data: HistoryPoint[] }>,
        ) => {
          const { apiId, data } = action.payload
          state.histories[apiId] = {
            data,
            isLoading: false,
            error: null,
          }
        },
      )
      .addCase(fetchHistoryForCoin.rejected, (state, action) => {
        const { apiId } = action.meta.arg
        state.histories[apiId] = {
          ...state.histories[apiId],
          data: state.histories[apiId]?.data || [],
          isLoading: false,
          error: action.payload || 'An unknown error occurred',
        }
      })
  },
})

export default historySlice.reducer
