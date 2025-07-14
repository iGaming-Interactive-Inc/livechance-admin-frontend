import { createSlice } from '@reduxjs/toolkit'
import {
  fetchAllDepositBonus,
  fetchAllJoiningBonus,
  fetchAllReferralBonus,
  fetchAllRegistrationsBonus,
  fetchAllRewards,
  fetchIndividualPlayerBonusDetails,
  getBonusDetails
} from 'redux-thunk/thunk/bonus'

const initialState = {
  allJoiningBonus: null,
  joiningBonusListLoading: false,
  allReferralBonus: null,
  referralBonusListLoading: false,
  allRewards: null,
  depositBonus: null,
  registrationBonus: null,
  bonusDetails: null,
  loading: false,
  individualPlayerBonuses: null
}

const bonusSlice = createSlice({
  name: 'bonusSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllJoiningBonus.pending, (state, action) => {
        return {
          ...state,
          joiningBonusListLoading: true
        }
      })
      .addCase(fetchAllJoiningBonus.fulfilled, (state, action) => {
        return {
          ...state,
          allJoiningBonus: action.payload.joiningBonuses,
          joiningBonusListLoading: false
        }
      })
      .addCase(fetchAllJoiningBonus.rejected, (state, action) => {
        return {
          ...state,
          joiningBonusListLoading: false
        }
      })
      .addCase(fetchAllReferralBonus.pending, (state, action) => {
        return {
          ...state,
          referralBonusListLoading: true
        }
      })
      .addCase(fetchAllReferralBonus.fulfilled, (state, action) => {
        return {
          ...state,
          allReferralBonus: action.payload.referralBonuses,
          referralBonusListLoading: false
        }
      })
      .addCase(fetchAllReferralBonus.rejected, (state, action) => {
        return {
          ...state,
          referralBonusListLoading: false
        }
      })
      .addCase(fetchAllRewards.fulfilled, (state, action) => {
        return {
          ...state,
          allRewards: action.payload
        }
      })
      .addCase(fetchAllDepositBonus.fulfilled, (state, action) => {
        return {
          ...state,
          depositBonus: action.payload
        }
      })
      .addCase(getBonusDetails.fulfilled, (state, action) => {
        return {
          ...state,
          bonusDetails: action.payload.bonus,
          loading: false
        }
      })
      .addCase(getBonusDetails.rejected, (state, action) => {
        return {
          ...state,
          loading: false,
          depositBonus: action.payload
        }
      })
      .addCase(fetchAllRegistrationsBonus.fulfilled, (state, action) => {
        return {
          ...state,
          registrationBonus: action.payload
        }
      })
      .addCase(fetchIndividualPlayerBonusDetails.fulfilled, (state, action) => {
        return {
          ...state,
          individualPlayerBonuses: action.payload
        }
      })
  }
})

export default bonusSlice.reducer
