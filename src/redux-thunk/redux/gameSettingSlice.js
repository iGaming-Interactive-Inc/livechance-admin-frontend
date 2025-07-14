import { createSlice } from '@reduxjs/toolkit'
import { fetchAllGameSetting, fetchAllGames, fetchSportsbookGames, fetchGamesAggregators, fetchGamesProvider, fetchSportsbettingTransactions, fetchCasinoTransactions, fetchCasinoGames, fetchAllCurrency, fetchCasinoCatagories, fetchAllSmartSoftCasinoGames, fetchHostTransactions, fetchHostTipTransactions, fetchHostUnSettledTips, fetchHostSettledTipTransactionsList } from 'redux-thunk/thunk/gameSetting'

const initialState = {
  allGameSetting: null,
  gameSettingDetail: null,
  allGames: null,
  sportsbookGames: null,
  gamesProviders: null,
  gamesAggregators: null,
  casinoGamesList: null,
  sportsbettingTransactions: null,
  casinoTransactions: null,
  allCurrencies: null,
  casinoCategories: null,
  casinoGames: null,
  hostTransactions: null,
  hostUnSettledTips: 0,
  hostSettledTipsTransactions: []
}

const gameSettingSlice = createSlice({
  name: 'gameSettingSlice',
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllGameSetting.fulfilled, (state, action) => {
        return {
          ...state,
          allGameSetting: action.payload.gameSettings
        }
      })
      .addCase(fetchAllCurrency.fulfilled, (state, action) => {
        return {
          ...state,
          allCurrencies: action.payload
        }
      })
      .addCase(fetchAllGames.fulfilled, (state, action) => {
        return {
          ...state,
          allGames: action.payload
        }
      })
      .addCase(fetchSportsbookGames.fulfilled, (state, action) => {
        return {
          ...state,
          sportsbookGames: action.payload
        }
      })
      .addCase(fetchGamesProvider.fulfilled, (state, action) => {
        return {
          ...state,
          gamesProviders: action.payload
        }
      })
      .addCase(fetchGamesAggregators.fulfilled, (state, action) => {
        return {
          ...state,
          gamesAggregators: action.payload
        }
      })
      .addCase(fetchCasinoGames.fulfilled, (state, action) => {
        return {
          ...state,
          casinoGamesList: action.payload
        }
      })
      .addCase(fetchSportsbettingTransactions.fulfilled, (state, action) => {
        return {
          ...state,
          sportsbettingTransactions: action.payload
        }
      })
      .addCase(fetchCasinoTransactions.fulfilled, (state, action) => {
        return {
          ...state,
          casinoTransactions: action.payload
        }
      })
      .addCase(fetchHostTransactions.fulfilled, (state, action) => {
        return {
          ...state,
          hostTransactions: action.payload
        }
      })
      .addCase(fetchHostTipTransactions.fulfilled, (state, action) => {
        return {
          ...state,
          hostTipTransactions: action.payload
        }
      })
      .addCase(fetchCasinoCatagories.fulfilled, (state, action) => {
        return {
          ...state,
          casinoCategories: action.payload
        }
      })
      .addCase(fetchAllSmartSoftCasinoGames.fulfilled, (state, action) => {
        return {
          ...state,
          casinoGames: action.payload
        }
      })
      .addCase(fetchHostSettledTipTransactionsList.fulfilled, (state, action) => {
        return {
          ...state,
          hostSettledTipsTransactions: action.payload
        }
      })
      .addCase(fetchHostUnSettledTips.fulfilled, (state, action) => {
        return {
          ...state,
          hostUnSettledTips: action.payload?.result
        }
      })
  }
})

export default gameSettingSlice.reducer
