import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'

import type { ICoin } from '@/models/ICoin'
import { fetchAllCoins } from '@/services/coinService'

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

export const fetchCoins = createAsyncThunk<
  ICoin[],
  undefined,
  { rejectValue: string }
>('coins/fetchCoins', async (_, { rejectWithValue }) => {
  try {
    const response = await fetchAllCoins()
    const mappedCoins = response.data.map((coin: any) => ({
      id: coin.id,
      apiId: coin.api_id,
      rank: coin.rank,
      symbol: coin.symbol,
      name: coin.name,
      maxSupply: coin.max_supply,
      explorerUrl: coin.explorer_url,
      imageUrl: coin.image_url,
    }))
    return mappedCoins
  } catch (error: any) {
    return rejectWithValue(error.message || 'Failed to fetch coins')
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
  },
})

export default coinSlice.reducer
