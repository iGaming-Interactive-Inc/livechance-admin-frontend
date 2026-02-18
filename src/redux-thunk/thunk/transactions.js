import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  approveWithdrawRequestService,
  getAllTransactionsService,
  getAllWithdrawRequestService,
  rejectWithdrawRequestService,
  getAllPaymentTransactionsService
} from 'network/services/transaction.service'
import {
  getAllBreezePayoutsService,
  releaseBreezePayoutService,
  declineBreezePayoutService
} from 'network/services/breezePayout.service'
import { manualWalletDepositService } from 'network/services/wallet.service'
import { fetchPlayerDetails } from './players'

export const fetchAllTransactions = createAsyncThunk(
  'fetch/allTransactions',
  async (data, thunkApi) => {
    try {
      const res = await getAllTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAllPaymentTransactions = createAsyncThunk(
  'fetch/payment-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getAllPaymentTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchBalanceAdjustment = createAsyncThunk(
  'fetch/balance-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getAllPaymentTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAllWithdrawRequests = createAsyncThunk(
  'fetch/allWithdrawRequests',
  async (data, thunkApi) => {
    try {
      const res = await getAllWithdrawRequestService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const approveWithdrawRequest = createAsyncThunk(
  'approve/withdrawRequest',
  async ({ withdrawRequestId, onSuccess }, thunkApi) => {
    try {
      const res = await approveWithdrawRequestService({ withdrawRequestId })
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const rejectWithdrawRequest = createAsyncThunk(
  'reject/withdrawRequest',
  async ({ withdrawRequestId, comment, onSuccess }, thunkApi) => {
    try {
      const res = await rejectWithdrawRequestService({ withdrawRequestId, comment })
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAllBreezePayouts = createAsyncThunk(
  'fetch/allBreezePayouts',
  async (data, thunkApi) => {
    try {
      const res = await getAllBreezePayoutsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0]?.description || error.message)
    }
  }
)

export const releaseBreezePayout = createAsyncThunk(
  'release/breezePayout',
  async ({ paymentGatewayTxnId, onSuccess }, thunkApi) => {
    try {
      const res = await releaseBreezePayoutService({ paymentGatewayTxnId })
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0]?.description || error.message)
    }
  }
)

export const declineBreezePayout = createAsyncThunk(
  'decline/breezePayout',
  async ({ paymentGatewayTxnId, reason, onSuccess }, thunkApi) => {
    try {
      const res = await declineBreezePayoutService({ paymentGatewayTxnId, reason })
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0]?.description || error.message)
    }
  }
)

export const depositManualAmount = createAsyncThunk(
  'wallet/manual-deposit',
  async ({ data, onComplete }, thunkApi) => {
    try {
      const res = await manualWalletDepositService(data)
      thunkApi.dispatch(fetchPlayerDetails(data.userId))
      onComplete()
      return res
    } catch (error) {
      onComplete()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
