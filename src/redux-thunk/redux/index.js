import { combineReducers } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import hamSlice from './hamSlice'
import toasterSlice from './toasterSlice'
import loaderSlice from './loaderSlice'
import playerSlice from './playerSlice'
import transactionsSlice from './transactionsSlice'
import gameReportsSlice from './gameReportsSlice'
import adminSlice from './adminSlice'
import sponsorSlice from './sponsorSlice'
import affiliateSlice from './affiliateSlice'
import bannerSlice from './bannerSlice'
import assetsSlice from './assetsSlice'
import cmsSlice from './cmsSlice'
import crmSlice from './crmSlice'
import gameSettingSlice from './gameSettingSlice'
import gameThemeSlice from './gameThemeSlice'
import dashboardSlice from './dashboardSlice'
import bonusSlice from './bonusSlice'
import upliftingWordsSlice from './upliftingWords'
import themeSlice from './themeSlice'
import adminLoginLogSlice from './systemManagement/loginLog'
import ibankrollKafkaLogsSlice from './systemManagement/ibankrollKafkaLogs'
import ibankrollTransactionLogsSlice from './systemManagement/ibankrollTransactionLogs'
import gameImageSlice from './gameImageSlice'
import wonderGirlSlice from './wonderGirlSlice'
import subscribedUserSlice from './subscribedUser'
import userFeedBackSlice from './userFeedBackSlice'
import partnerProgramSlice from './partnerProgramSlice'
import hostSlice from './hostSlice'
import announcementSlice from './announcementSlice'
import betterStackSlice from './betterStack.slice'

export const rootReducer = combineReducers({
  auth: authSlice,
  ham: hamSlice,
  toaster: toasterSlice,
  loader: loaderSlice,
  dashboard: dashboardSlice,
  systemMgmt: combineReducers({
    adminLoginLogs: adminLoginLogSlice,
    ibankrollKafkaLogs: ibankrollKafkaLogsSlice,
    ibankrollTransactionLogs: ibankrollTransactionLogsSlice
  }),
  players: playerSlice,
  transactions: transactionsSlice,
  gameReports: gameReportsSlice,
  admins: adminSlice,
  sponsors: sponsorSlice,
  banners: bannerSlice,
  gameSetting: gameSettingSlice,
  gameTheme: gameThemeSlice,
  cms: cmsSlice,
  crm: crmSlice,
  bonus: bonusSlice,
  themes: themeSlice,
  assets: assetsSlice,
  upliftingWords: upliftingWordsSlice,
  affiliates: affiliateSlice,
  gameImages: gameImageSlice,
  wonderGirlImage: wonderGirlSlice,
  subscribedUserSlice: subscribedUserSlice,
  userFeedBacks: userFeedBackSlice,
  partnerPrograms: partnerProgramSlice,
  hosts: hostSlice,
  announcement: announcementSlice,
  betterStack: betterStackSlice
})
