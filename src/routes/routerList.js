import { lazy } from 'react'
import { ROUTE_PATHS } from 'utils/constants/index'
import Login from 'pages/Auth/Login'

export const routerList = [
  {
    path: ROUTE_PATHS.dashboard,
    component: lazy(() => import('pages/Dashboard')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.login,
    component: Login,
    hasAuth: false
  },
  {
    path: ROUTE_PATHS.forgotPassword,
    component: lazy(() => import('pages/Auth/ForgotPassword')),
    hasAuth: false
  },
  {
    path: ROUTE_PATHS.resetPassword,
    component: lazy(() => import('pages/Auth/ResetPassword')),
    hasAuth: false
  },
  {
    path: `${ROUTE_PATHS.settings}/*`,
    component: lazy(() => import('pages/Settings')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.profile,
    component: lazy(() => import('pages/Profile')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.changePassword,
    component: lazy(() => import('pages/Auth/ChangePassword')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.casinoGames,
  //   component: lazy(() => import('pages/GameManagement/components/CasinoGames')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.gamesAggregators,
  //   component: lazy(() => import('pages/GameManagement/components/Aggregators')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.gamesProviders,
  //   component: lazy(() => import('pages/GameManagement/components/Providers')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.gameCategories,
  //   component: lazy(() => import('pages/GameManagement/components/Categories')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createCategory,
  //   component: lazy(() => import('pages/GameManagement/components/Categories/components/CreateCategory')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editCategory,
  //   component: lazy(() => import('pages/GameManagement/components/Categories/components/EditCategory')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.orderGames,
  //   component: lazy(() => import('pages/GameManagement/components/OrderGames')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.games,
    component: lazy(() => import('pages/GameManagement')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.gamesSportsbook,
  //   component: lazy(() => import('pages/GameManagement/components/Games')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.gamesProviders,
  //   component: lazy(() => import('pages/GameManagement/components/Providers')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.gamesAggregators,
  //   component: lazy(() => import('pages/GameManagement/components/Aggregators')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.sportsbettingTransactions,
  //   component: lazy(() => import('pages/TransactionsList/components/SportsbettingTransactions')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.casinoTransactions,
  //   component: lazy(() => import('pages/TransactionsList/components/CasinoTransactions')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.hostTransactions,
  //   component: lazy(() => import('pages/TransactionsList/components/HostTransactions')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.hostTipTransactions,
  //   component: lazy(() => import('pages/TransactionsList/components/HostTipTransactions')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.gameSettings,
    component: lazy(() => import('pages/GameSettings')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.editGameSettings,
    component: lazy(() => import('pages/GameSettings/components/EditGameSetting')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.gameThemeSettings,
  //   component: lazy(() => import('pages/GameThemeSetting')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createGameHeroTheme,
  //   component: lazy(() => import('pages/GameThemeSetting/components/CreateGameHeroTheme')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editGameHeroTheme,
  //   component: lazy(() => import('pages/GameThemeSetting/components/EditGameHeroTheme')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createGameBackgroundTheme,
  //   component: lazy(() => import('pages/GameThemeSetting/components/CreateGameBackgroundTheme')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editGameBackgroundTheme,
  //   component: lazy(() => import('pages/GameThemeSetting/components/EditGameBackgroundTheme')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.upliftingWords,
  //   component: lazy(() => import('pages/UpliftingWords')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.admins,
    component: lazy(() => import('pages/AdminManagement')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.ipManagement,
  //   component: lazy(() => import('pages/AdminManagement/components/IpManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.roleManagement,
  //   component: lazy(() => import('pages/AdminManagement/components/RoleManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createRole,
  //   component: lazy(() => import('pages/AdminManagement/components/RoleManagement/components/CreateRole')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editRole,
  //   component: lazy(() => import('pages/AdminManagement/components/RoleManagement/components/EditRole')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.rolesDetail,
  //   component: lazy(() => import('pages/AdminManagement/components/RoleManagement/components/RoleDetails')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.systemManagementLoginLogs,
  //   component: lazy(() => import('pages/AdminManagement/components/LoginLog')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.operationLog,
  //   component: lazy(() => import('pages/AdminManagement/components/OperationLog')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createAdmin,
  //   component: lazy(() => import('pages/AdminManagement/components/CreateAdmin')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.adminsDetail,
  //   component: lazy(() => import('pages/AdminManagement/components/AdminDetails')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editAdmin,
  //   component: lazy(() => import('pages/AdminManagement/components/EditAdmin')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.loginLog,
    component: lazy(() => import('pages/LoginLog')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.playerBalance,
  //   component: lazy(() => import('pages/PlayerManagement/components/PlayerBalance')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.onlinePlayer,
    component: lazy(() => import('pages/PlayerManagement/components/OnlinePlayers')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.users,
    component: lazy(() => import('pages/PlayerManagement')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.createUser,
    component: lazy(() => import('pages/PlayerManagement/components/CreatePlayer')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.editUser,
    component: lazy(() => import('pages/PlayerManagement/components/EditPlayer')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.usersDetail,
    component: lazy(() => import('pages/PlayerManagement/components/PlayerDetails')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.influencers,
  //   component: lazy(() => import('pages/InfluencerPlayerManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createInfluencer,
  //   component: lazy(() => import('pages/InfluencerPlayerManagement/components/CreateInfluencer')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editInfluencer,
  //   component: lazy(() => import('pages/InfluencerPlayerManagement/components/EditInfluencer')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.influencerDetail,
  //   component: lazy(() => import('pages/InfluencerPlayerManagement/components/InfluencerDetails')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.themeSettings,
  //   component: lazy(() => import('pages/ThemeManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createThemeSetting,
  //   component: lazy(() => import('pages/ThemeManagement/components/CreateThemeSetting')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editThemeSetting,
  //   component: lazy(() => import('pages/ThemeManagement/components/EditThemeSetting')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.affiliates,
  //   component: lazy(() => import('pages/AffiliateManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.affiliatesPlayers,
  //   component: lazy(() => import('pages/AffiliateManagement/components/AffiliatePlayers')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.affiliatesCommission,
  //   component: lazy(() => import('pages/AffiliateManagement/components/AffiliateCommission')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.affiliatesCommissionList,
  //   component: lazy(() => import('pages/AffiliateCommissionManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.affiliateProgram,
  //   component: lazy(() => import('pages/BecomeAffiliate')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.investorProgram,
  //   component: lazy(() => import('pages/BecomeInvestor')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.sponsors,
  //   component: lazy(() => import('pages/SponsorManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createSponsor,
  //   component: lazy(() => import('pages/SponsorManagement/components/CreateSponsor')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editSponsor,
  //   component: lazy(() => import('pages/SponsorManagement/components/EditSponsor')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.userFeedbacks,
  //   component: lazy(() => import('pages/UserFeedBackFormManagement')),
  //   hasAuth: true
  // },

  {
    path: ROUTE_PATHS.crmTemplate,
    component: lazy(() => import('pages/CrmTemplateManagement')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.createCrmTemplate,
    component: lazy(() => import('pages/CrmTemplateManagement/components/CreateCrmTemplate')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.editCrmTemplate,
    component: lazy(() => import('pages/CrmTemplateManagement/components/EditCrmTemplate')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.transactions,
    component: lazy(() => import('pages/TransactionsList')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.paymentTransactions,
    component: lazy(() => import('pages/PaymentTransactions')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.withdrawRequests,
    component: lazy(() => import('pages/WithdrawRequests')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.assets,
    component: lazy(() => import('pages/AssetsManagement')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.subscribedUser,
  //   component: lazy(() => import('pages/SubscribedUser')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.cms,
    component: lazy(() => import('pages/CmsManagement')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.createCms,
    component: lazy(() => import('pages/CmsManagement/components/CreateCms')),
    hasAuth: true
  },
  {
    path: ROUTE_PATHS.editCms,
    component: lazy(() => import('pages/CmsManagement/components/EditCms')),
    hasAuth: true
  },
  // {
  //   path: ROUTE_PATHS.banners,
  //   component: lazy(() => import('pages/BannerManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createBanner,
  //   component: lazy(() => import('pages/BannerManagement/components/CreateBanner')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editBanner,
  //   component: lazy(() => import('pages/BannerManagement/components/EditBanner')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.gamesImage,
  //   component: lazy(() => import('pages/GamesImageManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.wonderGirlsImages,
  //   component: lazy(() => import('pages/wonderGirlsImageManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.bonus,
  //   component: lazy(() => import('pages/BonusManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editJoiningBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/EditJoiningBonus')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editReferralBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/EditReferralBonus')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.onlineHost,
  //   component: lazy(() => import('pages/HostManagement/components/OnlineHost')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.hosts,
  //   component: lazy(() => import('pages/HostManagement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createHost,
  //   component: lazy(() => import('pages/HostManagement/components/CreateHost')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editHost,
  //   component: lazy(() => import('pages/HostManagement/components/EditHost')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.hostDetail,
  //   component: lazy(() => import('pages/HostManagement/components/HostDetails')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.otherBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/OtherBonuses')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createOtherBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/OtherBonuses/components/Create')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editOtherBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/OtherBonuses/components/Edit')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.cashback,
  //   component: lazy(() => import('pages/BonusManagement/components/DailyCashback')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editDailyCashbackBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/DailyCashback/components/Edit')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.depositBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/DepositBonus')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createDepositBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/DepositBonus/components/Create')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.depositBonusDetail,
  //   component: lazy(() => import('pages/BonusManagement/components/DepositBonus/components/Details')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editDepositBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/DepositBonus/components/Edit')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.registrationBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/RegistrationBonus')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createRegistrationBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/RegistrationBonus/components/Create')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.registrationBonusDetail,
  //   component: lazy(() => import('pages/BonusManagement/components/RegistrationBonus/components/Details')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editRegistrationBonus,
  //   component: lazy(() => import('pages/BonusManagement/components/RegistrationBonus/components/Edit')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.announcements,
  //   component: lazy(() => import('pages/Announcements')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createAnnouncement,
  //   component: lazy(() => import('pages/Announcements/components/CreateAnnouncement')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.editAnnouncement,
  //   component: lazy(() => import('pages/Announcements/components/EditAnnouncement')),
  //   hasAuth: true
  // },
  {
    path: ROUTE_PATHS.liveStreaming,
    component: lazy(() => import('pages/HostManagement/components/LiveStreaming')),
    hasAuth: true
  }
  // {
  //   path: ROUTE_PATHS.stopWebServers,
  //   component: lazy(() => import('pages/StopServers')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.createBSIntegration,
  //   component: lazy(() => import('pages/BetterStackManagement/CreateBSIntegration')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.listBSIntegration,
  //   component: lazy(() => import('pages/BetterStackManagement/ListBSIntegration')),
  //   hasAuth: true
  // },
  // {
  //   path: ROUTE_PATHS.monitoringDetails,
  //   component: lazy(() => import('pages/BetterStackManagement/MonitoringDetails')),
  //   hasAuth: true
  // }
]
