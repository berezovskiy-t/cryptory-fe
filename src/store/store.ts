import { combineReducers, configureStore } from '@reduxjs/toolkit'
import throttle from 'lodash.throttle'

import type { PriceState } from './priceSlice'
import authReducer from './authSlice'
import coinReducer from './coinSlice'
import priceReducer from './priceSlice'
import historyReducer from './historySlice'
import transactionReducer from './transactionSlice'

const loadState = (): { prices: PriceState } | undefined => {
  try {
    const serializedState = localStorage.getItem('priceState')
    if (serializedState === null) {
      return undefined
    }
    return JSON.parse(serializedState) as { prices: PriceState }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Could not load state from localStorage', err)
    return undefined
  }
}

const saveState = (state: { prices: PriceState }) => {
  try {
    const serializedState = JSON.stringify(state)
    localStorage.setItem('priceState', serializedState)
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Could not save state to localStorage', err)
  }
}

const rootReducer = combineReducers({
  auth: authReducer,
  coins: coinReducer,
  prices: priceReducer,
  history: historyReducer,
  transactions: transactionReducer,
})

export type RootState = ReturnType<typeof rootReducer>

const persistedState = loadState()

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  preloadedState: persistedState,
})

store.subscribe(
  throttle(() => {
    saveState({
      prices: store.getState().prices,
    })
  }, 3000),
)

export type AppDispatch = typeof store.dispatch
