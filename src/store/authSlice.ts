import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

import type { IUser } from '@/types'
import * as AuthService from '@/services/authService'

interface AuthState {
  user: IUser | null
  token: string | null
  isAuth: boolean
  isLoading: boolean
  error: string | null
  isInitializing: boolean
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuth: false,
  isLoading: false,
  error: null,
  isInitializing: true,
}

export const login = createAsyncThunk<
  { user: IUser; accessToken: string },
  { email: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const response = await AuthService.login(email, password)
    localStorage.setItem('token', response.data.accessToken)
    return response.data
  } catch (e) {
    if (axios.isAxiosError(e) && e.response) {
      return rejectWithValue(e.response.data.message)
    }
    return rejectWithValue('An unknown error occurred during login.')
  }
})

export const registration = createAsyncThunk<
  { user: IUser; accessToken: string },
  { email: string; password: string; firstName: string; lastName: string },
  { rejectValue: string }
>(
  'auth/registration',
  async ({ email, password, firstName, lastName }, { rejectWithValue }) => {
    try {
      const response = await AuthService.registration(
        email,
        password,
        firstName,
        lastName,
      )
      localStorage.setItem('token', response.data.accessToken)
      return response.data
    } catch (e) {
      if (axios.isAxiosError(e) && e.response) {
        return rejectWithValue(e.response.data.message)
      }
      return rejectWithValue('An unknown error occurred during registration.')
    }
  },
)

export const logout = createAsyncThunk('auth/logout', async () => {
  await AuthService.logout()
})

export const checkAuth = createAsyncThunk<
  { user: IUser; accessToken: string },
  void,
  { rejectValue: string }
>('auth/checkAuth', async (_, { rejectWithValue }) => {
  try {
    const response = await AuthService.refresh()
    localStorage.setItem('token', response.data.accessToken)
    return response.data
  } catch (e) {
    if (axios.isAxiosError(e)) {
      return rejectWithValue('Failed to refresh token')
    }
    return rejectWithValue('An unknown error occurred during token refresh.')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setInitialized: (state) => {
      state.isInitializing = false
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuth = true
        state.user = action.payload.user
        state.token = action.payload.accessToken
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(registration.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registration.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuth = true
        state.user = action.payload.user
        state.token = action.payload.accessToken
      })
      .addCase(registration.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuth = false
        localStorage.removeItem('token')
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.accessToken
        state.isAuth = true
        state.isInitializing = false
      })
      .addCase(checkAuth.rejected, (state) => {
        state.isInitializing = false
      })
  },
})
export const { setInitialized, clearError } = authSlice.actions
export default authSlice.reducer
