import { createAsyncThunk } from '@reduxjs/toolkit'
import { getBecomePartnersService } from 'network/services/partners.service'

export const fetchAffiliatePartners = createAsyncThunk(
  'fetch/affiliate-partners',
  async (data, thunkApi) => {
    try {
      const res = await getBecomePartnersService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchInvestorPartners = createAsyncThunk(
  'fetch/investor-partners',
  async (data, thunkApi) => {
    try {
      const res = await getBecomePartnersService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
