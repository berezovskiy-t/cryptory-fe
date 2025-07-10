import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'

import type { ICoin } from '@/models/ICoin'
import {
  fetchAllCoins,
  fetchCoinByApiId as fetchCoinByApiIdApi,
} from '@/services/coinService'

interface CoinState {
  coins: ICoin[]
  isLoading: boolean
  error: string | null
}

const initialState: CoinState = {
  coins: [],
  isLoading: false,
  error: null,
}

const mapCoinData = (coin: any): ICoin => ({
  id: coin.id,
  apiId: coin.api_id,
  rank: coin.rank,
  symbol: coin.symbol,
  name: coin.name,
  maxSupply: coin.max_supply,
  explorerUrl: coin.explorer_url,
  imageUrl: coin.image_url,
})

export const fetchCoins = createAsyncThunk<
  ICoin[],
  undefined,
  { rejectValue: string }
>('coins/fetchCoins', async (_, { rejectWithValue }) => {
  try {
    const response = await fetchAllCoins()
    return response.data.map(mapCoinData)
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to fetch coins')
  }
})

export const fetchCoinByApiId = createAsyncThunk<
  ICoin,
  string,
  { rejectValue: string }
>('coins/fetchCoinByApiId', async (apiId, { rejectWithValue }) => {
  try {
    const response = await fetchCoinByApiIdApi(apiId)
    return mapCoinData(response.data)
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to fetch coin')
  }
})

const coinSlice = createSlice({
  name: 'coins',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoins.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(
        fetchCoins.fulfilled,
        (state, action: PayloadAction<ICoin[]>) => {
          state.isLoading = false
          state.coins = action.payload
        },
      )
      .addCase(
        fetchCoins.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.isLoading = false
          state.error = action.payload || 'An unknown error occurred'
        },
      )
      .addCase(fetchCoinByApiId.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(
        fetchCoinByApiId.fulfilled,
        (state, action: PayloadAction<ICoin>) => {
          state.isLoading = false
          const newCoin = action.payload
          const existingIndex = state.coins.findIndex(
            (coin) => coin.id === newCoin.id,
          )
          if (existingIndex !== -1) {
            state.coins[existingIndex] = newCoin
          } else {
            state.coins.push(newCoin)
          }
        },
      )
      .addCase(
        fetchCoinByApiId.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.isLoading = false
          state.error = action.payload || 'An unknown error occurred'
        },
      )
  },
})

export default coinSlice.reducer
