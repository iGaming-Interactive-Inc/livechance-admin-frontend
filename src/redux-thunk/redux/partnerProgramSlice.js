import { createSlice } from '@reduxjs/toolkit'
import { fetchAffiliatePartners, fetchInvestorPartners } from 'redux-thunk/thunk/becomePartner'

const initialState = {
  allAffiliatePartners: null,
  allInvestorPartners: null
}

const partnerProgramSlice = createSlice({
  name: 'partnerPrograms',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAffiliatePartners.fulfilled, (state, action) => {
        return {
          ...state,
          allAffiliatePartners: action.payload
        }
      })
      .addCase(fetchInvestorPartners.fulfilled, (state, action) => {
        return {
          ...state,
          allInvestorPartners: action.payload
        }
      })
  }
})

export default partnerProgramSlice.reducer
