import { combineReducers, configureStore } from '@reduxjs/toolkit'

import authReducer from './authSlice'
import coinReducer from './coinSlice'

const rootReducer = combineReducers({
  auth: authReducer,
  coins: coinReducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
