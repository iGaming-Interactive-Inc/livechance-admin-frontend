import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  getAllGameImagesService,
  getGameImagesDetailService,
  updateGameImagesDetailsService
} from 'network/services/gameImage.service'

/**
 * Get All Game Images Thunk
 */
export const fetchAllGameImages = createAsyncThunk(
  'fetch/allGameImages',
  async (data, thunkApi) => {
    try {
      const res = await getAllGameImagesService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchGameImagesDetails = createAsyncThunk(
  'fetch/GameImagesDetail',
  async (gameId, thunkApi) => {
    try {
      const res = await getGameImagesDetailService(gameId)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Create Banner Thunk
 */
// export const createBanner = createAsyncThunk(
//   'create/banner',
//   async ({ data, onSuccess }, thunkApi) => {
//     try {
//       const res = await createBannerService(data)
//       onSuccess(res.id)
//       return res
//     } catch (error) {
//       return thunkApi.rejectWithValue(error[0].description)
//     }
//   }
// )

/**
 * Update Banner Thunk
 */
export const updateGameImages = createAsyncThunk(
  'update/GameImagesDetail',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateGameImagesDetailsService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
