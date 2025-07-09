import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface PriceUpdatePayload {
  symbol: string
  price: string
}

export interface PriceState {
  prices: Record<string, string>
}

const initialState: PriceState = {
  prices: {},
}

const priceSlice = createSlice({
  name: 'prices',
  initialState,
  reducers: {
    updatePrices: (state, action: PayloadAction<PriceUpdatePayload[]>) => {
      action.payload.forEach((update) => {
        state.prices[update.symbol] = update.price
      })
    },
  },
})

export const { updatePrices } = priceSlice.actions
export default priceSlice.reducer
