import { ReactComponent as EnglishIcon } from 'assets/images/English.svg'
import { ReactComponent as FrenchIcon } from 'assets/images/French.svg'
import { ReactComponent as GermanIcon } from 'assets/images/German.svg'
import { ReactComponent as SpanishIcon } from 'assets/images/Spanish.svg'
import { ReactComponent as PortugueseIcon } from 'assets/images/Portuguese.svg'

/* ==========================================================================
  LANGUAGES
  ========================================================================== */
const LANGUAGES = [
  { label: 'English', languageCode: 'en', flag: EnglishIcon },
  { label: 'German', languageCode: 'de', flag: GermanIcon },
  { label: 'Spanish', languageCode: 'es', flag: SpanishIcon },
  { label: 'French', languageCode: 'fr', flag: FrenchIcon },
  { label: 'Portuguese', languageCode: 'pt', flag: PortugueseIcon }
]

/* ==========================================================================
  HTTP Method Types
========================================================================== */
const METHOD_TYPES = {
  get: 'get',
  post: 'post',
  put: 'put',
  delete: 'delete',
  patch: 'patch'
}

/* ==========================================================================
LocalStorage / Cookie data
========================================================================== */
const TOKEN = 'admin_authtoken'
const LANGUAGE = 'admin_language'
const ADMIN_ID = 'admin_id'
const ROLE = 'operator_role'

/* ==========================================================================
Operator Roles
========================================================================== */
const OPERATOR_ROLES = {
  operator: 'OPERATOR',
  operatorUser: 'OPERATOR_USER'
}

/* ==========================================================================
Loader types
========================================================================== */
const LOADER_TYPE = {
  SCALE: 'scale',
  PULSE: 'pulse'
}

/* ==========================================================================
  TOASTER / NOTIFICATION Types
========================================================================== */
const TOASTER_TYPE = {
  success: 'success',
  error: 'error',
  warning: 'warning',
  info: 'info'
}

/* ==========================================================================
  Loader Types
========================================================================== */
const LOADER_HANDLER_TYPES = {
  page: 'pageLoader',
  submit: 'submitButtonLoader',
  table: 'tableLoader',
  tableForStream: 'tableForStream'
}

/* ==========================================================================
  Table Cell Type
========================================================================== */
const TABLE_CELL_TYPE = {
  status: 'status',
  description: 'description',
  switch: 'switch',
  button: 'button',
  array: 'array',
  settleButton: 'settleButton',
  date: 'date',
  text: 'text',
  longText: 'longText',
  link: 'link',
  image: 'image',
  number: 'number',
  integer: 'integer',
  amount: 'amount',
  default: 'default',
  color: 'color',
  crashMultiplier: 'crashMultiplier',
  updateIconButton: 'updateIconButton',
  updateTextClickable: 'updateTextClickable',
  deleteIconButton: 'deleteIconButton',
  actionCell: 'actionCell',
  editAndDisableCell: 'editAndDisableCell',
  addCountryButton: 'addCountryButton',
  enableDisable: 'enableDisable',
  withdrawRequestAction: 'withdrawRequestAction',
  crmTemplateAction: 'crmTemplateAction',
  object: 'object',
  actionEnableDisableCell: 'actionEnableDisableCell',
  deleteAndEnableDisableButton: 'deleteAndEnableDisableButton',
  deleteEditAndEnableDisableButton: 'deleteEditAndEnableDisableButton',
  deleteAndViewButton: 'deleteAndViewButton',
  stopPlayAndDeleteButton: 'stopPlayAndDeleteButton',
  video: 'video',
  nestedValue: 'nestedValue',
  nestedObjectWallet: 'nestedObjectWallet',
  dropdownOptions: 'dropdownOptions',
  breezePayoutAction: 'breezePayoutAction',
}

/* ==========================================================================
  All the navigation route Paths
========================================================================== */
const ROUTE_PATHS = {
  rootPath: '/',
  loginLog: '/login-logs',
  login: '/login',
  playerBalance: '/player-balance',
  onlinePlayer: '/online-player',
  changePassword: '/change-password',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password/:adminId/:token',
  settings: '/settings',
  dashboard: '/dashboard',
  profile: '/profile',
  gamesAggregators: '/games-manage/games-aggregator',
  gamesProviders: '/games-manage/games-provider',
  createCategory: '/categories/create',
  editCategory: '/categories/:categoryId/edit',
  gameCategories: '/game-categories',
  orderGames: '/order-games',
  gameSettings: '/game-settings',
  editGameSettings: '/game-settings/edit',
  users: '/users',
  usersDetail: '/users/:userId/details',
  createUser: '/users/create',
  editUser: '/users/:userId/edit',
  influencers: '/influencers',
  influencerDetail: '/influencers/:userId/details',
  createInfluencer: '/influencers/create',
  editInfluencer: '/influencers/:userId/edit',
  userFeedbacks: '/feedbacks',
  livestreams: '/livestreams',

  admins: '/system-manage/admins',
  roleManagement: '/system-manage/role-manage',
  ipManagement: '/system-manage/ip-manage',
  operationLog: '/system-manage/operation-manage',
  systemManagementLoginLogs: '/system-manage/login-logs',
  createRole: '/roles/create',
  editRole: '/roles/:adminId/edit',
  roles: '/system-manage/roles',
  rolesDetail: '/system-manage/roles/:roleId/details',
  games: '/games-manage/games-custom',
  casinoGames: '/games-manage/casino-games',
  gamesSportsbook: '/games-manage/games-sportsbook',
  sportsbettingTransactions: '/transactions/sportsbetting-transactions',
  casinoTransactions: '/transactions/casino-transactions',
  hostTransactions: '/transactions/host-transactions',
  hostTipTransactions: '/transactions/hosttip-transactions',
  createAdmin: '/admins/create',
  adminsDetail: '/system-manage/admins/:adminId/details',
  editAdmin: '/admins/:adminId/edit',
  sponsors: '/sponsors',
  createSponsor: '/sponsors/create',
  editSponsor: '/sponsors/:sponsorId/edit',
  banners: '/banners',
  createBanner: '/banners/create',
  editBanner: '/banners/:bannerId/edit',
  gamesImage: '/gamesImage',
  editGamesImage: '/gamesImage/:gameId/edit',
  wonderGirlsImages: '/wonderGirlsImages',
  createWonderGirlsImages: '/wonderGirlsImages/create',
  editWonderGirlsImages: '/wonderGirlsImages/:wonderGirlsImagesId/edit',
  subscribedUser: '/subscribedUser',
  gameThemeSettings: '/game-theme-settings',
  gameHeroTheme: '/game-themes/hero',
  createGameHeroTheme: '/game-themes/hero/create',
  editGameHeroTheme: '/game-themes/hero/:heroThemeId/edit',
  gameBackgroundTheme: '/game-themes/background',
  createGameBackgroundTheme: '/game-themes/background/create',
  editGameBackgroundTheme: '/game-themes/background/:backgroundThemeId/edit',
  transactions: '/transactions',
  affiliates: '/affiliates',
  affiliatesPlayers: 'affiliates/:affiliateId/users',
  affiliatesCommission: 'affiliates/:affiliateId/commission',
  affiliatesCommissionList: '/affiliates-commission',
  affiliateProgram: '/programs/affiliate',
  investorProgram: '/programs/investor',
  assets: '/assets',
  cms: '/cms',
  createCms: '/cms/create',
  editCms: '/cms/:cmsId/edit',
  crmTemplate: '/crm-template',
  createCrmTemplate: '/crm-template/create',
  editCrmTemplate: '/crm-template/:crmTemplateId/edit',
  withdrawRequests: '/withdraw-requests',
  breezePayouts: '/breeze-payouts',
  bonus: '/bonus',
  otherBonus: '/other-bonuses',
  createOtherBonus: '/bonus/other/create',
  editOtherBonus: '/bonus/other/:bonusId/edit',
  otherBonusDetail: '/bonus/other/:bonusId/details',
  cashback: '/cashback',
  editDailyCashbackBonus: '/bonus/cashback/:bonusId/edit',
  depositBonus: '/bonus/deposit',
  createDepositBonus: '/bonus/deposit/create',
  depositBonusDetail: '/bonus/deposit/:bonusId/details',
  editDepositBonus: '/bonus/deposit/:bonusId/edit',
  registrationBonus: '/bonus/registration',
  createRegistrationBonus: '/bonus/registration/create',
  editRegistrationBonus: '/bonus/registration/:bonusId/edit',
  registrationBonusDetail: '/bonus/registration/:bonusId/details',
  editReferralBonus: '/bonus/:bonusId/edit-referral-bonus',
  editJoiningBonus: '/bonus/:bonusId/edit-joining-bonus',
  themeSettings: '/theme-settings',
  createThemeSetting: '/theme-setting/create',
  editThemeSetting: '/theme-settings/:themeSettingId/edit',
  upliftingWords: '/uplifting-words',
  editUpliftingWords: '/uplifting-words/edit',
  crashReports: '/reports/crash-reports',
  notFound: '/not-found',
  paymentTransactions: '/payment-transactions',

  onlineHost: '/online-host',
  hosts: '/hosts',
  hostDetail: '/host/:hostId/details',
  createHost: '/host/create',
  editHost: '/host/:hostId/edit',
  announcements: '/announcements',
  createAnnouncement: '/announcements/create',
  editAnnouncement: '/announcements/:announcementId/edit',
  liveStreaming: '/live-streaming',
  stopWebServers: '/stop-servers',

  createBSIntegration: '/betterstack-integration/create',
  listBSIntegration: '/betterstack-integration/list',
  monitoringDetails: '/betterstack-integration/:integrationId/details',

  LiveVideoStreaming: '/live-video-streaming'
}

/* ==========================================================================
  All Recent tabs that are available
========================================================================== */
export const ROUTES_NAME = {
  [ROUTE_PATHS.dashboard]: 'dashboard',
  [ROUTE_PATHS.loginLog]: 'loginLog',
  [ROUTE_PATHS.playerBalance]: 'playerBalance',
  [ROUTE_PATHS.users]: 'playerList',
  [ROUTE_PATHS.onlinePlayer]: 'onlinePlayer',
  [ROUTE_PATHS.createUser]: 'createNew',
  [ROUTE_PATHS.admins]: 'admins',
  [ROUTE_PATHS.roleManagement]: 'roleManagement',
  [ROUTE_PATHS.ipManagement]: 'ipManagement',
  [ROUTE_PATHS.operationLog]: 'operationLog',
  [ROUTE_PATHS.systemManagementLoginLogs]: 'loginLogs',
  [ROUTE_PATHS.games]: 'customGames',
  [ROUTE_PATHS.gamesSportsbook]: 'games',
  [ROUTE_PATHS.gamesProviders]: 'providers',
  [ROUTE_PATHS.gamesAggregators]: 'aggregators',
  [ROUTE_PATHS.sportsbettingTransactions]: 'sportsbettingTransactions',
  [ROUTE_PATHS.casinoTransactions]: 'casinoTransactions',
  [ROUTE_PATHS.gameSettings]: 'customGameSettings',
  [ROUTE_PATHS.transactions]: 'customGamesTransactions',
  [ROUTE_PATHS.cms]: 'cms',
  [ROUTE_PATHS.crmTemplate]: 'crmTemplate',
  [ROUTE_PATHS.affiliates]: 'affiliates',
  [ROUTE_PATHS.sponsors]: 'sponsors',
  [ROUTE_PATHS.bonus]: 'bonusSetting',
  [ROUTE_PATHS.withdrawRequests]: 'withdrawRequests',
  [ROUTE_PATHS.breezePayouts]: 'breezePayouts',
  [ROUTE_PATHS.paymentTransactions]: 'paymentTransactions',
  [ROUTE_PATHS.banners]: 'banners',

  [ROUTE_PATHS.hosts]: 'hostList',
  [ROUTE_PATHS.onlineHost]: 'onlineHosts',
  [ROUTE_PATHS.createHost]: 'createNewHost',
  [ROUTE_PATHS.liveStreaming]: 'hostLiveStreams'
}

/* ==========================================================================
  DIALOG Types
========================================================================== */
const ACTION_TYPE = {
  add: 'add',
  update: 'update',
  delete: 'delete',
  view: 'view',
  hide: '',
  hardDelete: 'hardDelete',
  deposit: 'deposit',
  stop: 'stop',
  play: 'play'
}

const DEFAULT_GAME_ID = {
  CRASH: 1
}

const USER_TYPES = {
  BOT: 'BOT',
  USER: 'USER',
  ADMIN: 'ADMIN',
  INFLUENCER: 'INFLUENCER'
}

const USER_FILTER_FOR_MAIL = {
  ALL_USERS: 'ALL_USERS',
  ALL_ACTIVE_USERS: 'ALL_ACTIVE_USERS',
  LAST_ACTIVE_USERS_FROM_PAST_ONE_WEEK: 'LAST_ACTIVE_USERS_FROM_PAST_ONE_WEEK',
  LAST_ACTIVE_USERS_FROM_PAST_ONE_MONTH: 'LAST_ACTIVE_USERS_FROM_PAST_ONE_MONTH',
  LAST_ACTIVE_USERS_FROM_PAST_THREE_MONTHS: 'LAST_ACTIVE_USERS_FROM_PAST_THREE_MONTHS',
  LAST_ACTIVE_USERS_FROM_PAST_SIX_MONTHS: 'LAST_ACTIVE_USERS_FROM_PAST_SIX_MONTHS',
  LAST_ACTIVE_USERS_FROM_PAST_ONE_YEAR: 'LAST_ACTIVE_USERS_FROM_PAST_ONE_YEAR',
  ALL_INACTIVE_USERS: 'ALL_INACTIVE_USERS',
  LAST_INACTIVE_USERS_FROM_PAST_ONE_WEEK: 'LAST_INACTIVE_USERS_FROM_PAST_ONE_WEEK',
  LAST_INACTIVE_USERS_FROM_PAST_ONE_MONTH: 'LAST_INACTIVE_USERS_FROM_PAST_ONE_MONTH',
  LAST_INACTIVE_USERS_FROM_PAST_THREE_MONTHS: 'LAST_INACTIVE_USERS_FROM_PAST_THREE_MONTHS',
  LAST_INACTIVE_USERS_FROM_PAST_SIX_MONTHS: 'LAST_INACTIVE_USERS_FROM_PAST_SIX_MONTHS',
  LAST_INACTIVE_USERS_FROM_PAST_ONE_YEAR: 'LAST_INACTIVE_USERS_FROM_PAST_ONE_YEAR'
}

const AUTOMATIC_MAILS = [
  'WELCOME_ONBOARD',
  'WELCOME_AND_VERIFY_EMAIL',
  'RESET_PASSWORD'
]

const FONT_LIST = [
  'ui-monospace',
  'sans-serif',
  'system-ui',
  'serif',
  'monospace'
]

export const PERMISSION_LABEL = {
  R: 'Read',
  C: 'Create',
  T: 'Toggle',
  U: 'Update',
  D: 'Delete'
}

export const PERMISSIONS = {
  READ: 'R',
  CREATE: 'C',
  TOGGLE: 'T',
  UPDATE: 'U',
  DELETE: 'D'
}

export const DISABLE_ACTION_CELL = {
  check: 'check',
  eye: 'eye',
  edit: 'edit'
}

export const ROLE_NAMES = {
  superAdministrator: 'Super Administrator',
  generalManager: 'General Manager',
  platformAdministrator: 'Platform Administrator'
}

// Export All constant variables
export {
  TOASTER_TYPE,
  LANGUAGES,
  TOKEN,
  LANGUAGE,
  ADMIN_ID,
  ROLE,
  OPERATOR_ROLES,
  ROUTE_PATHS,
  LOADER_TYPE,
  METHOD_TYPES,
  LOADER_HANDLER_TYPES,
  TABLE_CELL_TYPE,
  DEFAULT_GAME_ID,
  ACTION_TYPE,
  USER_TYPES,
  USER_FILTER_FOR_MAIL,
  FONT_LIST,
  AUTOMATIC_MAILS
}

export const BONUS_STATUS = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  REFERRAL: 'referral',
  CASHBACk: 'cashback',
  OTHER_BONUS: 'other'
}

export const WalletFilterOptions = [
  {
    id: '1',
    label: 'Live Cash',
    value: '1'
  },
  {
    id: '2',
    label: 'Blue Chip',
    value: '2'
  }
]

export const providerType = [
  {
    id: 1,
    name: 'slots',
    value: '1',
    label: 'Slots',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 2,
    name: 'roulette',
    value: '2',
    label: 'Roulette',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 3,
    name: 'blackjack',
    value: '3',
    label: 'Blackjack',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 4,
    name: 'baccarat',
    value: '4',
    label: 'Baccarat',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  },
  {
    id: 5,
    name: 'game-shows',
    value: '5',
    label: 'Game Shows',
    rtp: '96%' // RTP can be a string or a number depending on how you want to represent it
  }
]
