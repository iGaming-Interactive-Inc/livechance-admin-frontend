import { createAsyncThunk } from '@reduxjs/toolkit'
import { getUserFeedBackInfoService } from 'network/services/feedback.service'

/**
 * Fetch Logged In User Feedback details
 */
export const fetchUserFeedBacks = createAsyncThunk(
  'fetch/UserFeedbacks',
  async (data, thunkApi) => {
    try {
      const res = await getUserFeedBackInfoService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

// /**
//  * Update User Language Thunk
//  */
// export const updateUserLanguage = createAsyncThunk('update/language', async ({ languageCode }, thunkApi) => {
//   try {
//     const res = await updateUserInfoService({ languageCode })
//     return res
//   } catch (error) {
//     return thunkApi.rejectWithValue(error[0].description)
//   }
// })
