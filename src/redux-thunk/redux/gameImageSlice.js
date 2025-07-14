import { createSlice } from '@reduxjs/toolkit'
import { fetchAllGameImages, fetchGameImagesDetails } from 'redux-thunk/thunk/gameImage'

const initialState = {
  allGameImage: null,
  gameImageDetail: null
}

const gameImageSlice = createSlice({
  name: 'gameImageSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllGameImages.fulfilled, (state, action) => {
        return {
          ...state,
          allGameImage: action.payload
        }
      })
      .addCase(fetchGameImagesDetails.fulfilled, (state, action) => {
        return {
          ...state,
          gameImageDetail: action.payload
        }
      })
  }
})

export default gameImageSlice.reducer
