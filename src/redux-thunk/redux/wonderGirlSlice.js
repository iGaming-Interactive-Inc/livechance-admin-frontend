import { createSlice } from '@reduxjs/toolkit'
import { fetchAllWonderGirls, fetchWonderGirlDetails } from 'redux-thunk/thunk/wonderGirls'

const initialState = {
  allWonderGirls: null,
  WonderGirlDetail: null
}

const wonderGirlSlice = createSlice({
  name: 'wonderGirlSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllWonderGirls.fulfilled, (state, action) => {
        return {
          ...state,
          allWonderGirls: action.payload
        }
      })
      .addCase(fetchWonderGirlDetails.fulfilled, (state, action) => {
        return {
          ...state,
          WonderGirlDetail: action.payload
        }
      })
  }
})

export default wonderGirlSlice.reducer
