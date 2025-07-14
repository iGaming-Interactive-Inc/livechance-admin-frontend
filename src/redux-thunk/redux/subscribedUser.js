import { createSlice } from '@reduxjs/toolkit'
import { fetchAllSubscribedUsers } from '../thunk/subscribedUser'

const initialState = {
  allSubscribedUser: null
}

const subscribedUserSlice = createSlice({
  name: 'subscribedUserSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllSubscribedUsers.fulfilled, (state, action) => {
        return {
          ...state,
          allSubscribedUser: action.payload
        }
      })
  }
})

export default subscribedUserSlice.reducer
