import { createSlice } from '@reduxjs/toolkit'
import { fetchAllAnnouncements, fetchPlayerAnnouncements } from 'redux-thunk/thunk/announcement'

const initialState = {
  allAnnouncements: null,
  playerAnnouncements: null
}

const announcementSlice = createSlice({
  name: 'announcementSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllAnnouncements.fulfilled, (state, action) => {
        return {
          ...state,
          allAnnouncements: action.payload
        }
      })
      .addCase(fetchPlayerAnnouncements.fulfilled, (state, action) => {
        return {
          ...state,
          playerAnnouncements: action.payload
        }
      })
  }
})

export default announcementSlice.reducer
