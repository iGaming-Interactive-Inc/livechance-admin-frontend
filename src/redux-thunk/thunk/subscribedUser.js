import { createAsyncThunk } from '@reduxjs/toolkit'
import { getAllSubscribedUsersService } from '../../network/services/subscribedUser.service'

/**
 * Get All Subscribed User Thunk
 */
export const fetchAllSubscribedUsers = createAsyncThunk(
  'fetch/allSubscribedUser',
  async (data, thunkApi) => {
    try {
      const res = await getAllSubscribedUsersService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
