import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  createWonderGirlService,
  deleteWonderGirlService,
  getAllWonderGirlsService,
  getWonderGirlDetailService,
  updateWonderGirlDetailsService
} from 'network/services/wonderGirlsImage.service'

/**
 * Get All WonderGirls Thunk
 */
export const fetchAllWonderGirls = createAsyncThunk(
  'fetch/allWonderGirls',
  async (data, thunkApi) => {
    try {
      const res = await getAllWonderGirlsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchWonderGirlDetails = createAsyncThunk(
  'fetch/wonderGirlDetail',
  async (wonderGirlId, thunkApi) => {
    try {
      const res = await getWonderGirlDetailService(wonderGirlId)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Create WonderGirls Thunk
 */
export const createWonderGirl = createAsyncThunk(
  'create/wonderGirl',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createWonderGirlService(data)
      onSuccess(res.id)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Update WonderGirls Thunk
 */
export const updateWonderGirls = createAsyncThunk(
  'update/wonderGirlDetail',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateWonderGirlDetailsService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Delete WonderGirls Thunk
 */
export const deleteWonderGirl = createAsyncThunk(
  'delete/wonderGirl',
  async ({ wonderGirlId, onSuccess }, thunkApi) => {
    try {
      const res = await deleteWonderGirlService(wonderGirlId)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
