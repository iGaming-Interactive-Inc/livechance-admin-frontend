import { createAsyncThunk } from '@reduxjs/toolkit'
import { getAllCurrenciesService } from 'network/services/currency.service'
import { getAllGameSettingsService, updateGameSettingsService, getAllGamesService, getAllSportsbookGamesService, getGamesProviderService, getGamesAggregatorsService, getSportsbettingTransactionsService, getCasinoTransactionsService, updateGameStatusService, updateGameProviderStatusService, getCasinoGamesService, loadCasinoGamesService, updateCasinoGameStatusService, createGameCategoryService, updateGameCategoryService, updateCategorySortOrderService, updateCasinoCategoryStatusService, getCasinoCatagoriesService, createGameCategoryAssetService, getAllSmartSoftCasinoGamesService, getHostTransactionsService, getHostTipTransactionsService, updateGamesSortOrderService, addCountryService, getHostSettledTipTransactionsService, getHostUnSettledTipsService, settleHostTipsService, updateCasinoGameProviderTypeService, updateCasinoGameRtpService } from 'network/services/game.service'

/**
 * Fetch all game settings
 */
export const fetchAllGameSetting = createAsyncThunk(
  'fetch/gameSettings',
  async (_, thunkApi) => {
    try {
      const res = await getAllGameSettingsService()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch all currencies
 */
export const fetchAllCurrency = createAsyncThunk(
  'fetch/currencies',
  async (_, thunkApi) => {
    try {
      const res = await getAllCurrenciesService()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Update game settings
 */
export const updateGameSetting = createAsyncThunk(
  'update/gameSettings',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateGameSettingsService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch Casino games
 */
export const fetchCasinoGames = createAsyncThunk(
  'fetch/casino-games',
  async (data, thunkApi) => {
    try {
      const res = await getCasinoGamesService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Update Game Status
 */
export const updateCasinoGameStatus = createAsyncThunk(
  'update/casinoGameStatus',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await updateCasinoGameStatusService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * load Casino games
 */
export const loadCasinoGames = createAsyncThunk(
  'load/casino-games',
  async ({ onLoadGameSuccess }, thunkApi) => {
    try {
      const res = await loadCasinoGamesService()
      await new Promise((resolve) => setTimeout(resolve, 3000))
      onLoadGameSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

// To be remove till end

/**
 * Fetch all games
 */
export const fetchAllGames = createAsyncThunk(
  'fetch/games',
  async (data, thunkApi) => {
    try {
      const res = await getAllGamesService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch all Sportsbook games
 */
export const fetchSportsbookGames = createAsyncThunk(
  'fetch/SportsbookGames',
  async (data, thunkApi) => {
    try {
      const res = await getAllSportsbookGamesService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch games providers
 */
export const fetchGamesProvider = createAsyncThunk(
  'fetch/games-providers',
  async (data, thunkApi) => {
    try {
      const res = await getGamesProviderService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch games aggregators
 */
export const fetchGamesAggregators = createAsyncThunk(
  'fetch/games-aggregators',
  async (data, thunkApi) => {
    try {
      const res = await getGamesAggregatorsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch sportsbetting transactions
 */
export const fetchSportsbettingTransactions = createAsyncThunk(
  'fetch/sportsbetting-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getSportsbettingTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Fetch casino transactions
 */
export const fetchCasinoTransactions = createAsyncThunk(
  'fetch/casino-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getCasinoTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchHostTransactions = createAsyncThunk(
  'fetch/host-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getHostTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchHostTipTransactions = createAsyncThunk(
  'fetch/host-tip-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getHostTipTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Update Game Status
 */
export const updateGameStatus = createAsyncThunk(
  'update/playerStatus',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await updateGameStatusService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

/**
 * Update Provider Status
 */
export const updateProviderStatus = createAsyncThunk(
  'update/playerStatus',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await updateGameProviderStatusService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const addCountry = createAsyncThunk(
  'update/addCountry',
  async ({ data, onSuccess, handleCountryDialogClose }, thunkApi) => {
    try {
      const res = await addCountryService(data)
      onSuccess()
      handleCountryDialogClose()
      return res
    } catch (error) {
      handleCountryDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const createCategory = createAsyncThunk(
  'create/create-category',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createGameCategoryService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateCategory = createAsyncThunk(
  'create/update-category',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateGameCategoryService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateCategorySortOrder = createAsyncThunk(
  'update/category-sort-order',
  async ({ data }, thunkApi) => {
    try {
      const res = await updateCategorySortOrderService(data)
      // onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateCategoryStatus = createAsyncThunk(
  'update/category-status',
  async ({ data, onSuccess, handleDialogClose }, thunkApi) => {
    try {
      const res = await updateCasinoCategoryStatusService(data)
      onSuccess()
      handleDialogClose()
      return res
    } catch (error) {
      handleDialogClose()
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchCasinoCatagories = createAsyncThunk(
  'fetch/casino-categories',
  async (data, thunkApi) => {
    try {
      const res = await getCasinoCatagoriesService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateCasinoGameCategoryAsset = createAsyncThunk(
  'create/upload-casino-game-category-img',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await createGameCategoryAssetService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchAllSmartSoftCasinoGames = createAsyncThunk(
  'fetch/smartsoft-casino-games',
  async (data, thunkApi) => {
    try {
      const res = await getAllSmartSoftCasinoGamesService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateGamesSortOrder = createAsyncThunk(
  'update/games-sort-order',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateGamesSortOrderService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchHostSettledTipTransactionsList = createAsyncThunk(
  'fetch/host-Settled-tip-transactions',
  async (data, thunkApi) => {
    try {
      const res = await getHostSettledTipTransactionsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const fetchHostUnSettledTips = createAsyncThunk(
  'fetch/host-UnSettled-tips',
  async (data, thunkApi) => {
    try {
      const res = await getHostUnSettledTipsService(data)
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const settleHostTips = createAsyncThunk(
  'host/settle-host-tips ',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await settleHostTipsService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateCasinoGameProviderType = createAsyncThunk(
  'update/casino-game-provider-type',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateCasinoGameProviderTypeService(data)
      onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)

export const updateCasinoGameRtp = createAsyncThunk(
  'update/casino-game-rtp',
  async ({ data, onSuccess }, thunkApi) => {
    try {
      const res = await updateCasinoGameRtpService(data)
      onSuccess && onSuccess()
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description)
    }
  }
)
