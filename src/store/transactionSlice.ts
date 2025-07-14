import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'

import type { ITransaction } from '@/models/ITransaction'
import {
  createTransaction,
  fetchTransactions as fetchTransactionsApi,
} from '@/services/transactionService'

interface TransactionState {
  transactions: ITransaction[]
  isLoading: boolean
  error: string | null
}

const initialState: TransactionState = {
  transactions: [],
  isLoading: false,
  error: null,
}

export const fetchTransactions = createAsyncThunk<
  ITransaction[],
  undefined,
  { rejectValue: string }
>('transactions/fetchTransactions', async (_, { rejectWithValue }) => {
  try {
    const response = await fetchTransactionsApi()
    return response.data
  } catch (error: unknown) {
    if (error instanceof Error) {
      return rejectWithValue(error.message)
    }
    return rejectWithValue(
      'An unknown error occurred while fetching transactions.',
    )
  }
})

export const addNewTransaction = createAsyncThunk<
  ITransaction,
  Omit<ITransaction, 'id' | 'createdAt' | 'updatedAt'>,
  { rejectValue: string }
>(
  'transactions/addNewTransaction',
  async (transaction, { rejectWithValue }) => {
    try {
      const response = await createTransaction(transaction)
      return response.data
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof (error as any).response?.data?.message === 'string'
      ) {
        return rejectWithValue((error as any).response.data.message)
      }
      if (error instanceof Error) {
        return rejectWithValue(error.message)
      }
      return rejectWithValue(
        'An unknown error occurred while adding the transaction.',
      )
    }
  },
)

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(
        fetchTransactions.fulfilled,
        (state, action: PayloadAction<ITransaction[]>) => {
          state.isLoading = false
          state.transactions = action.payload
        },
      )
      .addCase(
        fetchTransactions.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.isLoading = false
          state.error = action.payload || 'An unknown error occurred'
        },
      )
      .addCase(addNewTransaction.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(
        addNewTransaction.fulfilled,
        (state, action: PayloadAction<ITransaction>) => {
          state.isLoading = false
          state.transactions.push(action.payload)
        },
      )
      .addCase(
        addNewTransaction.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.isLoading = false
          state.error = action.payload || 'An unknown error occurred'
        },
      )
  },
})

export default transactionSlice.reducer
