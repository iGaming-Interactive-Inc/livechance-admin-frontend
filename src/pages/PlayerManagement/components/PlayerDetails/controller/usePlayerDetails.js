import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addPlayerCommentDetails, addPlayerGroupDetails, creditBalanceDetails, debitBalanceDetails, fetchEmailDetails, fetchPlayerCommentDetails, fetchPlayerDetails, removePlayerMFA, sendAnnouncementToPlayers, sendBonusAmountToPlayers, sendEmailToPlayers, updatePlayer, updatePlayerCommentDetails, updateWithdrawDetails } from 'redux-thunk/thunk/players'
import { depositManualAmount, fetchAllPaymentTransactions, fetchAllTransactions, fetchBalanceAdjustment } from 'redux-thunk/thunk/transactions'
import { BONUS_STATUS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllRewards, fetchIndividualPlayerBonusDetails } from 'redux-thunk/thunk/bonus'
import { fetchAllCrm } from 'redux-thunk/thunk/crmTemplate'
import { exportToXLSX } from 'helpers/index'
import { filterValues, generateStreamId, getValidFilters } from 'utils/common-function/index'
import { fetchCasinoTransactions } from 'redux-thunk/thunk/gameSetting'
import moment from 'moment'
import { fetchAllAnnouncements, fetchPlayerAnnouncements } from 'redux-thunk/thunk/announcement'
import { createLiveStream, deleteLiveStream, fetchAllLiveStreams, updateLiveStreams } from 'redux-thunk/thunk/liveStreams'

const initialFilter = {
  search: '',
  status: '',
  sortingBy: 'createdAt',
  sortingOrder: 'DESC',
  transactionType: '',
  currencyCode: ''
}

const initialCasinoFilter = {
  transactionId: '',
  gameId: '',
  actionType: '',
  actioneeId: '',
  transactionType: '',
  eventId: ''
}

export const usePlayerDetails = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { state } = useLocation()
  const { userId } = useParams()
  const { playerComments } = useSelector(state => state.players)
  const { playerEmails } = useSelector(state => state.players)
  const loading = useSelector(state => state.loader.tableLoader)
  const allAnnouncementsData = useSelector(state => state.announcement?.playerAnnouncements)
  const announcementsData = useSelector(state => state.announcement?.allAnnouncements?.announcementDetails)
  const { playerDetail } = useSelector(state => state.players)
  const playerDetailLoading = useSelector(state => state.loader.tableLoader)
  const allTransactionsData = useSelector(state => state.transactions.allPaymentTransactions)
  const playerCustomTransactions = useSelector(state => state.transactions.allTransactions)
  const allCasinoTransactions = useSelector((state) => state.gameSetting.casinoTransactions)
  const balTransactions = useSelector(state => state.transactions.balanceTransactions)
  const { individualPlayerBonuses } = useSelector(state => state.bonus)
  const { playerBonuses } = useSelector(state => state.players)
  const loadingForLiveStreams = useSelector((state) => state.loader.submitButtonLoader)
  const allLiveStreams = useSelector(state => state.hosts.allLiveStreams)
  const allCrmData = useSelector(state => state.crm.allCrm?.rows?.filter(item => item.category === 'RESET_PASSWORD')?.[0])

  const [openDialog, setOpenDialog] = useState(false)
  const [amount, setAmount] = useState(0.0000)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [openManualDepositDialog, setOpenManualDepositDialog] = useState(false)
  const [showAddGroupsDialog, setShowAddGroupsDialog] = useState(false)
  const [showBalanceDialog, setShowBalanceDialog] = useState(false)
  const [balType, setBalType] = useState('')
  const [reason, setReason] = useState('')
  const [balAmount, setBalAmount] = useState('')
  const [walletType, setWalletType] = useState('')
  const [selectedGroups, setSelectedGroups] = useState([])
  const [depositLoading, setDepositLoading] = useState(false)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentAnnouncementRows, setCurrentAnnouncementRows] = useState([])
  const [currentAnnouncementPage, setCurrentAnnouncementPage] = useState(0)
  const [announcementRowsPerPage, setAnnouncementRowsPerPage] = useState(10)
  const [currentPageEmailRows, setCurrentPageEmailRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [bonusDialogOpen, setBonusDialogOpen] = useState(false)
  const [announcementDialogOpen, setAnnouncementDialogOpen] = useState(false)
  const [commentDialogOpen, setCommentDialogOpen] = useState(false)
  const [currentBonusPageRows, setCurrentBonusPageRows] = useState([])
  const [currentBonusPage, setCurrentBonusPage] = useState(0)
  const [rowsBonusPerPage, setRowsBonusPerPage] = useState(10)
  const [isDialogOpen, setDialogOpen] = useState(false)
  const [resetDialogOpen, setResetDialogOpen] = useState(false)
  const [subject, setSubject] = useState('')
  const [content, setContent] = useState('')
  const [selectedTitle, setSelectedTitle] = useState('')
  const [announcementTitle, setAnnouncementTitle] = useState('')
  const [customCurrentPageRows, setCustomCurrentPageRows] = useState([])
  const [customCurrentPage, setCustomCurrentPage] = useState(0)
  const [customRowsPerPage, setCustomRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const [casinoCurrentPageRows, setCasinoCurrentPageRows] = useState([])
  const [casinoCurrentPage, setCasinoCurrentPage] = useState(0)
  const [casinoRowsPerPage, setCasinoRowsPerPage] = useState(10)
  const [casinoFilters, setCasinoFilters] = useState(initialCasinoFilter)
  const [comments, setComments] = useState(playerComments?.comments || '')
  const [bonusAmount, setBonusAmount] = useState(playerBonuses?.bonuses?.joiningBonusAmount || '')
  const [addedVideos, setAddedVideos] = useState([])
  const [meetingName, setMeetingName] = useState('')
  const [currentPageRowsForLiveStreams, setCurrentPageRowsForLiveStreams] = useState([])
  // eslint-disable-next-line
  const [rowsPerPageForLiveStreams, setRowsPerPageForLiveStreams] = useState(10)
  // eslint-disable-next-line
  const [currentPageForLiveStreams, setCurrentPageForLiveStreams] = useState(0)
  const [openDialogForLiveStreams, setOpenDialogForLiveStreams] = useState({ show: false })
  const [selectedStreamId, setSelectedStreamId] = useState(null)
  const [openDialogCreateNew, setOpenDialogCreateNew] = useState({ show: false })

  const predefinedGroups = [
    { id: 'group1', name: 'Bonus abusers' },
    { id: 'group2', name: 'Good player' },
    { id: 'group3', name: 'KYC verified' },
    { id: 'group4', name: 'Scam Player' }
  ]

  const customTableColumns = [
    {
      id: uuidv4(),
      label: t('transactionId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'User Name',
      value: 'userName',
      parent: 'user',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Game Name',
      value: 'name',
      parent: 'game',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('fromWallet'),
      value: 'sourceWalletId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('toWallet'),
      value: 'targetWalletId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('currency'),
      value: 'currency',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('amount'),
      value: 'amount',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('transactionType'),
      value: 'transactionType',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('paymentType'),
      value: 'paymentMethod',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.text
    }
  ]

  const casinoTableColumns = [
    {
      id: uuidv4(),
      label: 'ID',
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Player ID',
      value: 'actioneeId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'User Name',
      value: 'userName',
      parent: 'user',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Game Name',
      value: 'gameName',
      parent: 'casinoGame',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Game ID',
      value: 'gameId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Transaction ID',
      value: 'transactionId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Action',
      value: 'actionType',
      type: TABLE_CELL_TYPE.text
    },
    {
      label: 'Time',
      id: uuidv4(),
      value: 'time',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Amount',
      value: 'amount',
      type: TABLE_CELL_TYPE.number
    },
    {
      id: uuidv4(),
      label: 'TransactionType',
      value: 'transactionType',
      type: TABLE_CELL_TYPE.text
    }
  ]

  const emailTableColumns = [
    {
      id: uuidv4(),
      label: t('id'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('receiverId'),
      value: 'receiverId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('receiverMail'),
      value: 'receiverMail',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('subject'),
      value: 'subject',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('content'),
      value: 'mail',
      type: TABLE_CELL_TYPE.description
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('updatedAt'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    }
  ]

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('transactionId'),
      value: 'transactionId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('actioneeId'),
      value: 'actioneeId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('actioneeName'),
      key: 'userName',
      value: 'User',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('currency'),
      value: 'currency.code',
      type: TABLE_CELL_TYPE.nestedValue
    },
    {
      id: uuidv4(),
      label: t('amount'),
      value: 'amount',
      type: TABLE_CELL_TYPE.text
    },
    // {
    //   id: uuidv4(),
    //   label: t('amountInUSD'),
    //   value: 'convertedAmount',
    //   type: TABLE_CELL_TYPE.text
    // },
    {
      id: uuidv4(),
      label: t('transactionType'),
      value: 'transactionType',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('paymentType'),
      value: 'paymentMethod',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.text
    }
  ]

  const announcementsTableColumns = [
    {
      id: uuidv4(),
      label: t('announcementId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('title'),
      value: 'title',
      parent: 'announcement',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      parent: 'announcement',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('pinned'),
      value: 'isPinned',
      parent: 'announcement',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('description'),
      value: 'description',
      parent: 'announcement',
      type: TABLE_CELL_TYPE.description
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    }
    // {
    //   id: uuidv4(),
    //   label: t('action'),
    //   activeKey: 'status',
    //   type: TABLE_CELL_TYPE.editDisableAndPinCell,
    //   onClick: editOrDisableHandler
    // }
  ]

  const transactionTypeFilterOptions = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: 'Credit', value: 'credit' },
    { id: uuidv4(), label: 'Debit', value: 'debit' }
  ]

  const actionTypeFilterOptions = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: 'Win', value: 'Win' },
    { id: uuidv4(), label: 'Lose', value: 'Lose' },
    { id: uuidv4(), label: 'Bet Placing', value: 'betPlacing' },
    { id: uuidv4(), label: 'Bet Placing Abort', value: 'betPlacingAbort' },
    { id: uuidv4(), label: 'Bet Single', value: 'betSingle' },
    { id: uuidv4(), label: 'Bet Express', value: 'betExpress' },
    { id: uuidv4(), label: 'Bet System', value: 'betSystem' },
    { id: uuidv4(), label: 'Cancel', value: 'cancel' },
    { id: uuidv4(), label: 'Cash Out Simple', value: 'cashOutSimple' },
    { id: uuidv4(), label: 'Tip', value: 'Tip' },
    { id: uuidv4(), label: 'Bet Payed Abort', value: 'BetPayedAbort' }
  ]

  const bonusTableColumns = [
    {
      id: uuidv4(),
      label: t('id'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('title'),
      value: 'promotionTitle',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('daysToClear'),
      value: 'daysToClear',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('bonusType'),
      value: 'bonusType',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('bonusAmount'),
      value: 'bonusAmount',
      type: TABLE_CELL_TYPE.number
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('updatedAt'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    }
  ]

  const tableColumnsForLiveStreams = [
    {
      id: uuidv4(),
      label: t('hostId'),
      value: 'hostId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('name'),
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('streamVideo'),
      value: 'defaultStreamUrl',
      type: TABLE_CELL_TYPE.video
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'isLiveStreamActive',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('action'),
      type: TABLE_CELL_TYPE.deleteIconButton,
      onClick: (row) => {
        setSelectedStreamId(row.meetingId)
        setOpenDialogForLiveStreams({ show: true, message: 'Do you want to delete this stream ?', title: 'Delete Stream', isDeleteBtn: true })
      }
    }
  ]

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setContent('')
    setSubject('')
  }

  const handleCloseResetDialog = () => {
    setResetDialogOpen(false)
    setContent('')
    setSubject('')
  }

  const handleSubjectChange = (event) => {
    setSubject(event.target.value)
  }

  const handleContentChange = (value) => {
    setContent(value)
  }

  const refetchEmailList = () => {
    dispatch(fetchEmailDetails(userId))
  }

  const handleSendEmail = () => {
    dispatch(sendEmailToPlayers({
      data: {
        userId: +userId,
        subject: subject,
        content: content
      },
      onSuccess: refetchEmailList
    }))
    handleCloseDialog()
    handleCloseResetDialog()
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllPaymentTransactions({
      limit,
      offset: 0,
      userName: playerDetail?.userName
    }))
  }

  useEffect(() => {
    dispatch(fetchAllLiveStreams({
      limit: rowsPerPage,
      offset: 0,
      userId: userId
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allLiveStreams) {
      setCurrentPageRowsForLiveStreams(allLiveStreams?.rows)
    }
  }, [allLiveStreams])

  useEffect(() => {
    if (userId) {
      dispatch(fetchPlayerDetails(userId))
      dispatch(fetchPlayerCommentDetails(userId))
      dispatch(fetchEmailDetails(userId))
      dispatch(fetchAllRewards({
        userId,
        bonusType: BONUS_STATUS.OTHER_BONUS
      }))
      dispatch(fetchIndividualPlayerBonusDetails({
        userId,
        limit: rowsBonusPerPage,
        offset: 0
      }))
      dispatch(fetchAllCrm({
        limit: 10,
        offset: 0
      }))
      dispatch(fetchAllTransactions({
        actioneeId: userId,
        limit: customRowsPerPage,
        offset: 0,
        ...getValidFilters(filterValues(filters))
      }))
      dispatch(
        fetchCasinoTransactions({
          actioneeId: userId,
          limit: rowsPerPage,
          offset: 0
        })
      )
      dispatch(fetchAllAnnouncements())
      dispatch(fetchPlayerAnnouncements({
        userId: userId.toString()
        // limit: rowsPerPage,
        // offset: 0,
        // ...getValidFilters(filterValues(filters))
      }))
    }
    // eslint-disable-next-line
  }, [userId])

  useEffect(() => {
    if (playerEmails?.mailDetails?.rows) {
      setCurrentPageEmailRows(playerEmails?.mailDetails?.rows)
    }
  }, [playerEmails])

  useEffect(() => {
    if (allAnnouncementsData?.rows) {
      setCurrentAnnouncementRows(allAnnouncementsData?.rows)
    }
  }, [allAnnouncementsData])

  useEffect(() => {
    if (individualPlayerBonuses) {
      setCurrentBonusPageRows(individualPlayerBonuses?.rows.map(bonuses => ({
        ...bonuses,
        daysToClear: bonuses.bonus?.daysToClear,
        description: bonuses.bonus?.description,
        bonusAmount: bonuses?.bonusAmount,
        promotionTitle: bonuses.bonus?.promotionTitle
      })))
    }
  }, [individualPlayerBonuses])

  useEffect(() => {
    if (playerDetail && playerDetail.group) {
      const existingGroupIds = Object.keys(playerDetail.group)
      const combinedGroups = [...predefinedGroups, ...existingGroupIds]
      const uniqueGroups = [...new Set(combinedGroups)]
      setSelectedGroups(uniqueGroups)
    }
  }, [playerDetail?.group])

  useEffect(() => {
    dispatch(fetchAllPaymentTransactions({
      limit: rowsPerPage,
      offset: 0,
      userName: state?.userName
    }))
    dispatch(fetchBalanceAdjustment({
      limit: 20,
      offset: 0,
      userName: state?.userName,
      paymentMethod: 'balanceAdjustment'
    }))
  }, [])

  useEffect(() => {
    if (allTransactionsData) {
      const formattedData = allTransactionsData.rows.map(transaction => ({
        ...transaction,
        // currency: transaction?.sourceWallet?.currency?.code || transaction?.targetWallet?.currency?.code
      }))
      setCurrentPageRows(formattedData)
    }
  }, [allTransactionsData])

  useEffect(() => {
    if (playerCustomTransactions) {
      const formattedData = playerCustomTransactions.rows.map(transaction => ({
        ...transaction,
        currency: transaction?.sourceWallet?.currency?.code || transaction?.targetWallet?.currency?.code
      }))
      setCustomCurrentPageRows(formattedData)
    }
  }, [playerCustomTransactions])

  useEffect(() => {
    if (allCasinoTransactions) {
      setCasinoCurrentPageRows(allCasinoTransactions.rows)
    }
  }, [allCasinoTransactions])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllPaymentTransactions({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        userName: playerDetail?.userName
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const handleOpenDialog = () => {
    setDialogOpen(true)
  }

  const handleResetDialog = () => {
    setContent(allCrmData?.content)
    setSubject(allCrmData?.subject)
    setResetDialogOpen(true)
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const remove2FAHandler = () => {
    dispatch(removePlayerMFA({
      userId,
      onSuccess: () => { dispatch(fetchPlayerDetails(userId)) },
      handleDialogClose
    }))
  }

  const depositAmountHandler = () => {
    setDepositLoading(true)
    dispatch(depositManualAmount({
      data: { userId, walletId: selectedWallet, amount },
      onComplete: () => {
        setAmount(0.0000)
        setSelectedWallet(null)
        setDepositLoading(false)
        setOpenManualDepositDialog(false)
      }
    }))
  }

  // const pageChangeHandlerForLiveStreams = (_, value) => {
  //   const newChangedPage = value - 1
  //   if (currentPageForLiveStreams !== newChangedPage) {
  //     dispatch(fetchAllLiveStreams({
  //       limit: rowsPerPageForLiveStreams,
  //       offset: newChangedPage * rowsPerPageForLiveStreams,
  //       userId: userId
  //     }))
  //     setCurrentPageRowsForLiveStreams(newChangedPage)
  //   }
  // }

  // const handleRowChangeForLiveStreams = (e) => {
  //   const limit = e.target.value
  //   setRowsPerPageForLiveStreams(limit)
  //   setCurrentPageForLiveStreams(0)
  //   dispatch(fetchAllLiveStreams({
  //     limit,
  //     offset: 0,
  //     userId: userId
  //   }))
  // }

  const handleUpdateCommentStatus = async (id) => {
    try {
      // setStatusButtonLoading(true)

      const commentToUpdate = playerComments?.comments.find(comment => comment.id === id)

      if (commentToUpdate) {
        const newStatus = commentToUpdate.status === 'active' ? 'inactive' : 'active'

        await dispatch(updatePlayerCommentDetails({
          data: {
            commentId: id,
            commentStatus: newStatus
          },
          onSuccess: () => {
            refetchPlayerList()
            // setStatusButtonLoading(false)
          }
        }))
      } else {
        console.error('Comment not found for id:', id)
        // setStatusButtonLoading(false)
      }
    } catch (error) {
      console.error('Error updating comment status', error)
      // setStatusButtonLoading(false)
    }
  }

  const handleWithdraw = (userId) => {
    dispatch(updateWithdrawDetails({
      data: {
        userId,
        isWithdraw: !playerDetail?.isWithdrawEnabled
      },
      onSuccess: () => {
        refetchPlayerDetails()
      }
    }))
  }

  const handleKycToggle = () => {
    const isApproved = playerDetail?.sumsubKycStatus?.basicKyc === 'completed'
    const newStatus = isApproved
      ? { basicKyc: '', advancedKyc: '' }
      : { basicKyc: 'completed', advancedKyc: 'completed' }

    dispatch(updatePlayer({
      payload: {
        id: userId,
        sumsubKycStatus: newStatus
      },
      onSuccess: () => {
        refetchPlayerDetails()
      }
    }))
  }

  const handleBonusRowChange = (e) => {
    const limit = e.target.value
    setRowsBonusPerPage(limit)
    setCurrentBonusPage(0)
    dispatch(fetchIndividualPlayerBonusDetails({
      userId,
      limit,
      offset: 0
    }))
  }

  const bonusPageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentBonusPage !== newChangedPage) {
      dispatch(fetchIndividualPlayerBonusDetails({
        userId,
        limit: rowsBonusPerPage,
        offset: newChangedPage * rowsBonusPerPage
      }))
      setCurrentBonusPage(newChangedPage)
    }
  }

  const handleCommentSubmit = () => {
    dispatch(addPlayerCommentDetails({
      data: {
        userId: userId,
        comments: comments
      },
      onSuccess: refetchPlayerList
    }))
    setCommentDialogOpen(false)
  }

  const handleCommentCancel = () => {
    setCommentDialogOpen(false)
  }

  const refetchPlayerList = () => {
    dispatch(fetchPlayerCommentDetails(userId))
  }

  const handleConfirmGroups = () => {
    const groupsKeyValue = selectedGroups.reduce((result, groupId) => {
      const selectedGroup = predefinedGroups.find(group => group.id === groupId)
      if (selectedGroup) {
        result[selectedGroup.id] = selectedGroup.name
      }
      return result
    }, {})

    dispatch(addPlayerGroupDetails({
      data: {
        userId: userId,
        group: groupsKeyValue
      },
      onSuccess: () => {
        dispatch(fetchPlayerDetails(userId))
        setShowAddGroupsDialog(false)
      }
    }))
  }

  const handleBalanceAmount = () => {
    balType !== 'deposit'
      ? dispatch(creditBalanceDetails({
          data: {
            userId: userId,
            amount: balAmount,
            reason: reason,
            currencyId: walletType
          },
          onSuccess: () => {
            dispatch(fetchBalanceAdjustment({
              limit: 20,
              offset: 0,
              userName: state?.userName,
              paymentMethod: 'balanceAdjustment'
            }))
            setShowBalanceDialog(false)
          }
        }))
      : dispatch(debitBalanceDetails({
        data: {
          userId: userId,
          amount: balAmount,
          reason: reason,
          currencyId: walletType
        },
        onSuccess: () => {
          dispatch(fetchBalanceAdjustment({
            limit: 20,
            offset: 0,
            userName: state?.userName,
            paymentMethod: 'balanceAdjustment'
          }))
          setShowBalanceDialog(false)
        }
      }))
  }

  const refetchBonusList = () => {
    dispatch(fetchIndividualPlayerBonusDetails({ userId }))
  }

  const refetchAnnounceemntList = () => {
    dispatch(fetchPlayerAnnouncements({ userId }))
  }

  const refetchPlayerDetails = () => {
    dispatch(fetchPlayerDetails(userId))
  }

  const handleBonusAmountSubmit = () => {
    const selectedBonus = playerBonuses?.rows.find(bonus => bonus.promotionTitle === selectedTitle)

    if (selectedBonus) {
      dispatch(sendBonusAmountToPlayers({
        data: {
          bonusId: selectedBonus.id,
          userId: state.id,
          bonusType: BONUS_STATUS.OTHER_BONUS
        },
        onSuccess: refetchBonusList
      }))
    }
    setBonusDialogOpen(false)
  }

  const handleAnnouncementSubmit = () => {
    const selectedAnnouncement = announcementsData?.rows.find(announcement => announcement.title === announcementTitle)

    if (selectedAnnouncement) {
      dispatch(sendAnnouncementToPlayers({
        data: {
          announcementId: selectedAnnouncement?.id,
          status: selectedAnnouncement?.status,
          userId: state.id
        },
        onSuccess: refetchAnnounceemntList
      }))
    }

    setAnnouncementDialogOpen(false)
  }

  const handleBonusCancel = () => {
    setBonusDialogOpen(false)
  }

  const handleEmailRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchEmailDetails({
      limit,
      offset: 0
    }))
  }

  const emailPageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchEmailDetails({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const onSearchHandler = () => {
    dispatch(fetchAllTransactions({
      actioneeId: state.id,
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    setCustomCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchAllTransactions({
      actioneeId: state.id,
      limit: rowsPerPage,
      offset: 0
    }))
    setCustomCurrentPage(0)
    setFilters(initialFilter)
  }

  const statusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('pending'), value: 'pending' },
    { id: uuidv4(), label: t('success'), value: 'success' },
    { id: uuidv4(), label: t('failed'), value: 'failed' }
  ]

  const transactionTypeFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('deposit'), value: 'deposit' },
    { id: uuidv4(), label: t('withdraw'), value: 'withdraw' },
    { id: uuidv4(), label: t('refund'), value: 'refund' },
    { id: uuidv4(), label: t('bet'), value: 'bet' },
    { id: uuidv4(), label: t('win'), value: 'win' },
    { id: uuidv4(), label: t('rollback'), value: 'rollback' }
  ]

  const sortingByFilterOption = [
    { id: uuidv4(), label: t('createdAt'), value: 'createdAt' },
    { id: uuidv4(), label: t('amount'), value: 'amount' }
  ]

  const sortingOrderFilterOption = [
    { id: uuidv4(), label: t('ascending'), value: 'ASC' },
    { id: uuidv4(), label: t('descending'), value: 'DESC' }
  ]

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onDownloadReport = () => {
    const columns = tableColumns.map(column => column.label)
    const data = currentPageRows.map(item => {
      const obj = {}
      tableColumns.forEach(a => {
        switch (a.type) {
          case TABLE_CELL_TYPE.number:
            obj[a.value] = Number(item[a.value]).toFixed(4)
            break
          case TABLE_CELL_TYPE.date:
            obj[a.value] = moment(item[a.value])
              .local()
              .format(a.format || 'MMM Do YYYY , HH:mm')
            break
          default:
            obj[a.value] = item[a.value]
        }
      })
      return obj
    })
    exportToXLSX(data, columns, 'transactions')
  }

  const customPageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (customCurrentPage !== newChangedPage) {
      dispatch(fetchAllTransactions({
        actioneeId: userId,
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(filterValues(filters))
      }))
      setCustomCurrentPage(newChangedPage)
    }
  }

  const handleCustomRowChange = (e) => {
    const limit = e.target.value
    // setCustomCurrentPageRows(limit)
    setCustomCurrentPage(0)
    dispatch(fetchAllTransactions({
      actioneeId: userId,
      limit,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
  }

  const handleCasinoFilters = (filterKey, filterValue) => {
    setCasinoFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const onCasinoSearchHandler = () => {
    const filteredSearchValues = filterValues(casinoFilters)
    dispatch(
      fetchCasinoTransactions({
        actioneeId: userId,
        limit: casinoRowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCasinoCurrentPage(0)
  }

  const onCasinoResetFilterHandler = () => {
    const filteredSearchValues = filterValues(initialCasinoFilter)
    dispatch(
      fetchCasinoTransactions({
        actioneeId: userId,
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCasinoCurrentPage(0)
    setCasinoFilters(initialCasinoFilter)
  }

  const casinoPageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (casinoCurrentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(casinoFilters)
      dispatch(
        fetchCasinoTransactions({
          actioneeId: userId,
          limit: casinoRowsPerPage,
          offset: newChangedPage * casinoRowsPerPage,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCasinoCurrentPage(newChangedPage)
    }
  }

  const casinoHandleRowChange = (e) => {
    const limit = e.target.value
    setCasinoRowsPerPage(limit)
    setCasinoCurrentPage(0)
    const filteredSearchValues = filterValues(casinoFilters)
    dispatch(
      fetchCasinoTransactions({
        actioneeId: userId,
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handleAnnouncementRowChange = (e) => {
    const limit = e.target.value
    setAnnouncementRowsPerPage(limit)
    setCurrentAnnouncementPage(0)
    dispatch(fetchPlayerAnnouncements({
      userId
      // limit,
      // offset: 0,
      // ...getValidFilters(filterValues(filters))
    }))
  }

  const handleAnnouncementPageChange = (_, value) => {
    const newChangedPage = value - 1
    if (currentAnnouncementPage !== newChangedPage) {
      dispatch(fetchPlayerAnnouncements({
        userId
        // limit: announcementRowsPerPage,
        // offset: newChangedPage * announcementRowsPerPage,
        // ...getValidFilters(filterValues(filters))
      }))
      setCurrentAnnouncementPage(newChangedPage)
    }
  }

  const handleOpenDialogForCreateNew = () => {
    setOpenDialogCreateNew({ show: true })
  }

  const handleCloseDialogForCreateNew = () => {
    setAddedVideos([])
    setMeetingName('')
    setOpenDialogCreateNew({ show: false })
  }

  const refetchLiveStreamsList = () => {
    setOpenDialogForLiveStreams(false)
    dispatch(fetchAllLiveStreams({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage,
      userId: userId
    }))
  }

  const handleCreateNewLiveStream = () => {
    if (addedVideos.length === 1 && meetingName.trim()) {
      const meetingId = generateStreamId()
      const data = new FormData()
      data.append('videoFile', addedVideos[0])
      data.append('meetingName', meetingName)
      data.append('userId', userId)
      data.append('meetingId', meetingId)
      data.append('rating', 'R')

      dispatch(createLiveStream({
        data,
        onSuccess: () => {
          handleCloseDialogForCreateNew()
          refetchLiveStreamsList()
        }
      }))
    } else {
      if (!meetingName.trim()) {
        alert('Please enter a valid meeting name.')
      }
      if (addedVideos.length !== 1) {
        alert('Please select exactly one video.')
      }
    }
  }

  const handleAnnouncementCancel = () => {
    setAnnouncementDialogOpen(false)
  }

  const handleDialogCloseForLiveStreams = (value) => {
    setOpenDialogForLiveStreams(false)
  }

  const deleteStreamHandler = () => {
    dispatch(deleteLiveStream({
      meetingId: selectedStreamId,
      handleDialogClose,
      onSuccess: refetchLiveStreamsList
    }))
  }

  const updateStatusHandler = () => {
    dispatch(updateLiveStreams({
      data: {
        id: playerDetail?.id,
        status: !playerDetail.isLiveStreamActive
      },
      handleDialogClose,
      onSuccess: refetchLiveStreamsList
    }))
  }

  return {
    t,
    userId,
    navigate,
    playerDetail,
    playerDetailLoading,
    handleDialogClose,
    remove2FAHandler,
    openDialog,
    setOpenDialog,
    amount,
    setAmount,
    setSelectedWallet,
    depositLoading,
    depositAmountHandler,
    openManualDepositDialog,
    setOpenManualDepositDialog,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    setCurrentPageRows,
    setCurrentPage,
    pageChangeHandler,
    allTransactionsData,
    balTransactions,
    handleCommentSubmit,
    handleCommentCancel,
    comments,
    setCommentDialogOpen,
    commentDialogOpen,
    setComments,
    playerComments,
    handleUpdateCommentStatus,
    showAddGroupsDialog,
    setShowAddGroupsDialog,
    selectedGroups,
    setSelectedGroups,
    predefinedGroups,
    handleConfirmGroups,
    currentBonusPageRows,
    bonusTableColumns,
    currentBonusPage,
    individualPlayerBonuses,
    rowsBonusPerPage,
    bonusPageChangeHandler,
    handleBonusRowChange,
    playerBonuses,
    bonusDialogOpen,
    setBonusDialogOpen,
    selectedTitle,
    setSelectedTitle,
    handleBonusAmountSubmit,
    setBonusAmount,
    handleBonusCancel,
    bonusAmount,
    showBalanceDialog,
    setShowBalanceDialog,
    balType,
    setBalType,
    reason,
    setReason,
    balAmount,
    setBalAmount,
    handleBalanceAmount,
    playerEmails,
    emailTableColumns,
    handleOpenDialog,
    isDialogOpen,
    resetDialogOpen,
    handleCloseDialog,
    subject,
    handleSubjectChange,
    content,
    handleContentChange,
    handleSendEmail,
    loading,
    emailPageChangeHandler,
    handleEmailRowChange,
    currentPageEmailRows,
    setCurrentPageEmailRows,
    handleResetDialog,
    handleCloseResetDialog,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    sortingByFilterOption,
    transactionTypeFilterOption,
    sortingOrderFilterOption,
    filters,
    handleFilters,
    onDownloadReport,
    playerCustomTransactions,
    customTableColumns,
    // currentPageRows,
    // setCurrentPageRows,
    customCurrentPageRows,
    setCustomCurrentPageRows,
    customCurrentPage,
    setCustomCurrentPage,
    customRowsPerPage,
    setCustomRowsPerPage,
    customPageChangeHandler,
    handleCustomRowChange,
    casinoFilters,
    handleCasinoFilters,
    onCasinoSearchHandler,
    onCasinoResetFilterHandler,
    allCasinoTransactions,
    casinoTableColumns,
    casinoCurrentPageRows,
    casinoRowsPerPage,
    casinoCurrentPage,
    casinoPageChangeHandler,
    casinoHandleRowChange,
    transactionTypeFilterOptions,
    actionTypeFilterOptions,
    handleWithdraw,
    handleKycToggle,
    currentAnnouncementRows,
    announcementsTableColumns,
    currentAnnouncementPage,
    allAnnouncementsData,
    announcementRowsPerPage,
    handleAnnouncementPageChange,
    handleAnnouncementRowChange,
    setAnnouncementDialogOpen,
    announcementDialogOpen,
    handleAnnouncementCancel,
    announcementTitle,
    setAnnouncementTitle,
    handleAnnouncementSubmit,
    announcementsData,
    tableColumnsForLiveStreams,
    allLiveStreams,
    rowsPerPageForLiveStreams,
    currentPageRowsForLiveStreams,
    openDialogForLiveStreams,
    loadingForLiveStreams,
    currentPageForLiveStreams,
    handleDialogCloseForLiveStreams,
    updateStatusHandler,
    deleteStreamHandler,
    openDialogCreateNew,
    handleCreateNewLiveStream,
    handleOpenDialogForCreateNew,
    handleCloseDialogForCreateNew,
    addedVideos,
    setAddedVideos,
    meetingName,
    setMeetingName,
    walletType,
    setWalletType
  }
}
