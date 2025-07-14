import { createSlice } from '@reduxjs/toolkit'
import { fetchUserFeedBacks } from 'redux-thunk/thunk/feedback'

const initialState = {
  allUserFeedBacks: null
}

const userFeedbackSlice = createSlice({
  name: 'userFeedbacks',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserFeedBacks.fulfilled, (state, action) => {
        return {
          ...state,
          allUserFeedBacks: action.payload
        }
      })
  }
})

export default userFeedbackSlice.reducer
