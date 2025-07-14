import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  createAffiliateCommissionService,
  createAffiliateService,
  deleteAffiliateService,
  getAffiliatesCommissionsService,
  getAffiliatesStatsService,
  getAllAffiliatePlayerService,
  getAllAffiliateService,
  settleCommissionService,
  updateAffiliateCommissionService
} from 'network/services/affiliates.service'

export const fetchAllAffiliates = createAsyncThunk(
  'fetch/allAffiliates',
  async (data, thunkApi) => {
    try {
      const res = await getAllAffiliateService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const createAffiliate = createAsyncThunk(
  'create/affiliate',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createAffiliateService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const deleteAffiliate = createAsyncThunk(
  'delete/affiliate',
  async ({ affiliateId, onSuccess }, thunkApi) => {
    try {
      const res = await deleteAffiliateService(affiliateId)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAllAffiliatedPlayers = createAsyncThunk(
  'fetch/allAffiliatesPlayers',
  async (data, thunkApi) => {
    try {
      const res = await getAllAffiliatePlayerService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAffiliateStats = createAsyncThunk(
  'fetch/affiliateStats',
  async (data, thunkApi) => {
    try {
      const res = await getAffiliatesStatsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const createAffiliateCommission = createAsyncThunk(
  'create/affiliate',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createAffiliateCommissionService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateAffiliateCommission = createAsyncThunk(
  'update/affiliate',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateAffiliateCommissionService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAffiliateCommission = createAsyncThunk(
  'fetch/affiliateCommissions',
  async (data, thunkApi) => {
    try {
      const res = await getAffiliatesCommissionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const settleAffiliateCommission = createAsyncThunk(
  'create/settle-affiliate-commission',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await settleCommissionService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
