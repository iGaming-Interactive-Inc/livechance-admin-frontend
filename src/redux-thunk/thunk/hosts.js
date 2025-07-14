import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  createHostService, depositAmountForHostService, getAllHostsService,
  getHostDetailService, getOnlineHosts, updateHostService,
  updateHostStatusService
} from 'network/services/hosts.service'
import {
  // getPlayerDetailService,
  // updatePlayerService,
  // updatePlayerStatusService,
  removePlayerMFAService,
  getLoginLogs
} from 'network/services/players.service'

export const fetchAllHosts = createAsyncThunk(
  'fetch/allHosts',
  async (data, thunkApi) => {
    try {
      const res = await getAllHostsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchHostDetails = createAsyncThunk(
  'fetch/HostDetail',
  async (userId, thunkApi) => {
    try {
      const res = await getHostDetailService(userId)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const createHost = createAsyncThunk(
  'create/host',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createHostService(data)
      onSuccess(res)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateHost = createAsyncThunk(
  'update/host',
  async ({ payload, onSuccess }, thunkApi) => {
    try {
      const res = await updateHostService(payload)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateHostStatus = createAsyncThunk(
  'update/hostStatus',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await updateHostStatusService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const removePlayerMFA = createAsyncThunk(
  'remove/playerMFA',
  async ({ userId, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await removePlayerMFAService(userId)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchLoginLogs = createAsyncThunk(
  'fetch/loginLogs',
  async (data, thunkApi) => {
    try {
      const res = await getLoginLogs(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchOnlineHosts = createAsyncThunk(
  'fetch/onlineHosts',
  async (data, thunkApi) => {
    try {
      const res = await getOnlineHosts(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const depositAmountForHost = createAsyncThunk(
  'add/depositForHost',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await depositAmountForHostService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
