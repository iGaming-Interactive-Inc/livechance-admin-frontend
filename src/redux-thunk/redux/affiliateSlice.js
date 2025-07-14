import { createSlice } from '@reduxjs/toolkit'
import { fetchAffiliateCommission, fetchAffiliateStats, fetchAllAffiliatedPlayers, fetchAllAffiliates } from 'redux-thunk/thunk/affiliates'

const initialState = {
  allAffiliates: null,
  affiliatePlayers: null,
  affiliateStats: null,
  affiliateCommissions: null
}

const affiliateSlice = createSlice({
  name: 'affiliateSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllAffiliates.fulfilled, (state, action) => {
        return {
          ...state,
          allAffiliates: action.payload
        }
      })
      .addCase(fetchAllAffiliatedPlayers.fulfilled, (state, action) => {
        return {
          ...state,
          affiliatePlayers: action.payload?.affiliateUsers || []
        }
      })
      .addCase(fetchAffiliateStats.fulfilled, (state, action) => {
        return {
          ...state,
          affiliateStats: action.payload
        }
      })
      .addCase(fetchAffiliateCommission.fulfilled, (state, action) => {
        return {
          ...state,
          affiliateCommissions: action.payload
        }
      })
  }
})

export default affiliateSlice.reducer
