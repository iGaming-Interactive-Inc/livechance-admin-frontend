import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate'
import AnnouncementSharpIcon from '@mui/icons-material/AnnouncementSharp'
import CampaignIcon from '@mui/icons-material/Campaign'
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard'
import CellTowerIcon from '@mui/icons-material/CellTower'
import CircleOutlinedIcon from '@mui/icons-material/CircleOutlined'
import CollectionsIcon from '@mui/icons-material/Collections'
import CollectionsBookmarkIcon from '@mui/icons-material/CollectionsBookmark'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import DomainIcon from '@mui/icons-material/Domain'
import DvrIcon from '@mui/icons-material/Dvr'
import EmailIcon from '@mui/icons-material/Email'
import FeedOutlinedIcon from '@mui/icons-material/FeedOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined'
import LayersIcon from '@mui/icons-material/Layers'
import LocalAtmOutlinedIcon from '@mui/icons-material/LocalAtmOutlined'
import PaidOutlinedIcon from '@mui/icons-material/PaidOutlined'
import PaletteIcon from '@mui/icons-material/Palette'
import PermMediaIcon from '@mui/icons-material/PermMedia'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import SportsSoccerOutlinedIcon from '@mui/icons-material/SportsSoccerOutlined'
import StreamIcon from '@mui/icons-material/StreamOutlined'
import VideoFileIcon from '@mui/icons-material/VideoFile'
import { v4 as uuidv4 } from 'uuid'

import { ROUTE_PATHS } from 'utils/constants/index'

export const sidebarOptions = [
  {
    key: uuidv4(),
    label: 'dashboard',
    path: ROUTE_PATHS.dashboard,
    icon: DashboardOutlinedIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'systemManagement',
    icon: SettingsOutlinedIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'admins',
        path: ROUTE_PATHS.admins,
        icon: DomainIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'roleManagement',
        path: ROUTE_PATHS.roleManagement,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'ipManagement',
        path: ROUTE_PATHS.ipManagement,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      // {
      //   key: uuidv4(),
      //   label: 'operationLog',
      //   path: ROUTE_PATHS.operationLog,
      //   icon: CircleOutlinedIcon,
      //   subMenus: []
      // },
      {
        key: uuidv4(),
        label: 'loginLog',
        path: ROUTE_PATHS.systemManagementLoginLogs,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'gameSettings',
        path: ROUTE_PATHS.gameSettings,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'gameThemeSettings',
        path: ROUTE_PATHS.gameThemeSettings,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'crashUpliftingWords',
        path: ROUTE_PATHS.upliftingWords,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'players',
    icon: GroupsOutlinedIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'playerList',
        path: ROUTE_PATHS.users,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'onlinePlayer',
        path: ROUTE_PATHS.onlinePlayer,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'playerBalance',
        path: ROUTE_PATHS.playerBalance,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'loginLog',
        path: ROUTE_PATHS.loginLog,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'livestreams',
    path: ROUTE_PATHS.livestreams,
    icon: StreamIcon,
    subMenus: []
  },
  // {
  //   key: uuidv4(),
  //   label: 'hosts',
  //   icon: GroupsOutlinedIcon,
  //   subMenus: [
  //     {
  //       key: uuidv4(),
  //       label: 'hostList',
  //       path: ROUTE_PATHS.hosts,
  //       icon: CircleOutlinedIcon
  //     },
  //     {
  //       key: uuidv4(),
  //       label: 'onlineHosts',
  //       path: ROUTE_PATHS.onlineHost,
  //       icon: CircleOutlinedIcon
  //     }
  //     // {
  //     //   key: uuidv4(),
  //     //   label: 'Host Transaction',
  //     //   path: ROUTE_PATHS.hostTransactions,
  //     //   icon: CircleOutlinedIcon
  //     // },
  //     // {
  //     //   key: uuidv4(),
  //     //   label: 'Host Tip Transaction',
  //     //   path: ROUTE_PATHS.hostTipTransactions,
  //     //   icon: CircleOutlinedIcon
  //     // }
  //   ]
  // },
  {
    key: uuidv4(),
    label: 'gameManagement',
    icon: SportsSoccerOutlinedIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'Aggregators',
        path: ROUTE_PATHS.gamesAggregators,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'Providers',
        path: ROUTE_PATHS.gamesProviders,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'Categories',
        path: ROUTE_PATHS.gameCategories,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'customGames',
        path: ROUTE_PATHS.games,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'customGameSettings',
        path: ROUTE_PATHS.gameSettings,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'casinoGames',
        path: ROUTE_PATHS.casinoGames,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'Order Games',
        path: ROUTE_PATHS.orderGames,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'financialReport',
    icon: LocalAtmOutlinedIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'customGamesTransactions',
        path: ROUTE_PATHS.transactions,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'casinoTransactions',
        path: ROUTE_PATHS.casinoTransactions,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'influencers',
    path: ROUTE_PATHS.influencers,
    icon: CellTowerIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'themeSetting',
    path: ROUTE_PATHS.themeSettings,
    icon: PaletteIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'bonusSetting',
    path: ROUTE_PATHS.bonus,
    icon: CardGiftcardIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'affiliates',
    icon: StreamIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'affiliatesList',
        path: ROUTE_PATHS.affiliates,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'commissionSettlementList',
        path: ROUTE_PATHS.affiliatesCommissionList,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'Become Partner',
    icon: StreamIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'Investor',
        path: ROUTE_PATHS.investorProgram,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'Affiliate',
        path: ROUTE_PATHS.affiliateProgram,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'announcements',
    path: ROUTE_PATHS.announcements,
    icon: AnnouncementSharpIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'affiliates',
    path: ROUTE_PATHS.affiliates,
    icon: StreamIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'bonusSetting',
    icon: CardGiftcardIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'specialBonuses',
        path: ROUTE_PATHS.otherBonus,
        icon: CircleOutlinedIcon
      },
      {
        key: uuidv4(),
        label: 'cashback',
        path: ROUTE_PATHS.cashback,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'depositBonus',
        path: ROUTE_PATHS.depositBonus,
        icon: CircleOutlinedIcon,
        subMenus: []
      },
      {
        key: uuidv4(),
        label: 'registrationBonus',
        path: ROUTE_PATHS.registrationBonus,
        icon: CircleOutlinedIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'sponsors',
    path: ROUTE_PATHS.sponsors,
    icon: CampaignIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'Feedback',
    path: ROUTE_PATHS.userFeedbacks,
    icon: CampaignIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'banner',
    path: ROUTE_PATHS.banners,
    icon: InsightsOutlinedIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'customGamesImage',
    path: ROUTE_PATHS.gamesImage,
    icon: PermMediaIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'wonderGirls',
    path: ROUTE_PATHS.wonderGirlsImages,
    icon: AddPhotoAlternateIcon,
    subMenus: []
  },
  // {
  //   key: uuidv4(),
  //   label: 'Subscribed User',
  //   path: ROUTE_PATHS.subscribedUser,
  //   icon: PeopleAltIcon,
  //   subMenus: []
  // },
  {
    key: uuidv4(),
    label: 'crmTemplate',
    path: ROUTE_PATHS.crmTemplate,
    icon: EmailIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'paymentTransactions',
    path: ROUTE_PATHS.paymentTransactions,
    icon: PaidOutlinedIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'withdrawRequests',
    path: ROUTE_PATHS.withdrawRequests,
    icon: FeedOutlinedIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'Breeze Payouts',
    path: ROUTE_PATHS.breezePayouts,
    icon: PaidOutlinedIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'imageGallery',
    path: ROUTE_PATHS.assets,
    icon: CollectionsIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'cms',
    path: ROUTE_PATHS.cms,
    icon: LayersIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'stopServer',
    path: ROUTE_PATHS.stopWebServers,
    icon: LayersIcon,
    subMenus: []
  },
  {
    key: uuidv4(),
    label: 'betterStackManagement',
    icon: CollectionsBookmarkIcon,
    subMenus: [
      {
        key: uuidv4(),
        label: 'betterStackList',
        path: ROUTE_PATHS.listBSIntegration,
        icon: DvrIcon
      },
      {
        key: uuidv4(),
        label: 'betterStackCreate',
        path: ROUTE_PATHS.createBSIntegration,
        icon: AddCircleOutlineIcon
      }
    ]
  },
  {
    key: uuidv4(),
    label: 'Live Video Streaming',
    path: ROUTE_PATHS.LiveVideoStreaming,
    icon: VideoFileIcon,
    subMenus: []
  }
]
