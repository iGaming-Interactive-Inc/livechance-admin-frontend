import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { removePlayerMFA } from 'redux-thunk/thunk/players'
import { depositManualAmount } from 'redux-thunk/thunk/transactions'
import { fetchHostDetails } from 'redux-thunk/thunk/hosts'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import {
  fetchHostSettledTipTransactionsList, fetchHostTipTransactions,
  fetchHostTransactions, settleHostTips
} from 'redux-thunk/thunk/gameSetting'
import { filterValues, getValidFilters } from 'utils/common-function/index'
import { createLiveStream, deleteLiveStream, fetchAllLiveStreams, updateLiveStreams } from 'redux-thunk/thunk/liveStreams'

const initialFilterForHostBet = {
  transactionType: ''
}

const initialFilterForHostTip = {
  transactionType: 'tip_credit'
}

export const useHostDetailsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { hostId } = useParams()

  const [openDialog, setOpenDialog] = useState(false)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [value, setValue] = useState(0)
  const [selectedStreamId, setSelectedStreamId] = useState(null)

  const [currentPageRowsForHostBets, setCurrentPageRowsForHostBets] = useState([])
  const [currentPageForHostBets, setCurrentPageForHostBets] = useState(0)
  const [rowsPerPageForHostBets, setRowsPerPageForHostBets] = useState(10)
  const [filtersForHostBet, setFiltersForHostBet] = useState(initialFilterForHostBet)
  const [filtersForHostTip, setFiltersForHostTip] = useState(initialFilterForHostTip)
  const [openDialogCreateNew, setOpenDialogCreateNew] = useState({ show: false })
  const [addedVideos, setAddedVideos] = useState([])
  const [meetingName, setMeetingName] = useState('')
  const [currentPageForLiveStreams, setCurrentPageForLiveStreams] = useState(0)
  const [rowsPerPageForLiveStreams, setRowsPerPageForLiveStreams] = useState(10)
  const [currentPageRowsForLiveStreams, setCurrentPageRowsForLiveStreams] = useState([])
  const [selectedLiveStream, setSelectedLiveStream] = useState(null)
  const [openDialogForLiveStreams, setOpenDialogForLiveStreams] = useState({ show: false })

  const [amount, setAmount] = useState(0.0000)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [openManualDepositDialog, setOpenManualDepositDialog] = useState(false)
  const [depositLoading, setDepositLoading] = useState(false)
  const { hostDetail } = useSelector(state => state.hosts)
  const playerDetailLoading = useSelector(state => state.loader.tableLoader)
  const { hostSettledTipsTransactions } = useSelector(state => state.gameSetting)
  const allHostTransactions = useSelector((state) => state.gameSetting.hostTipTransactions)
  const allHostBetTransactions = useSelector((state) => state.gameSetting.hostTransactions)
  const loading = useSelector((state) => state.loader.tableLoader)
  const loadingForLiveStreams = useSelector((state) => state.loader.submitButtonLoader)
  const allLiveStreams = useSelector(state => state.hosts.allLiveStreams)

  const hostUnSettledTips = useSelector(state => state.hosts?.hostDetail?.result?.hostWallets.find((ele) => ele.primary === true).nonCashAmount)

  const transactionTypeFilterOptions = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: 'Bet', value: 'bet' },
    { id: uuidv4(), label: 'Win', value: 'win' }
  ]

  const transactionTypeFilterOptionsForTip = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: 'Tip', value: 'tip_credit' },
    { id: uuidv4(), label: 'Deposit', value: 'deposit_money_to_wallet' }
  ]

  const handleFilters = (filterKey, filterValue) => {
    setFiltersForHostBet((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const handleFiltersForTipsTransactions = (filterKey, filterValue) => {
    setFiltersForHostTip((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const handleChange = (e, newValue) => {
    setValue(newValue)
  }

  const deleteOrDisableHandler = (data, action) => {
    setSelectedLiveStream(data)
    if (action === ACTION_TYPE.update) {
      const title = data.isLiveStreamActive
        ? 'Disabled Live Stream'
        : 'Enable Live Stream'

      const message = data.isLiveStreamActive
        ? t('doYouWantToDisableThisLiveStream')
        : t('doYouWantToActivateThisLiveStream')
      setOpenDialogForLiveStreams({ show: true, message, title, isDeleteBtn: false })
    }

    if (action === ACTION_TYPE.delete) {
      const title = 'Delete Live Stream'

      const message = 'Do you want to delete this Live Stream?'
      setOpenDialogForLiveStreams({ show: true, message, title, isDeleteBtn: true })
    }
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: 'ID',
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    // {
    //   id: uuidv4(),
    //   label: 'Player ID',
    //   value: 'userId',
    //   type: TABLE_CELL_TYPE.text
    // },
    {
      id: uuidv4(),
      label: 'Host ID',
      value: 'hostId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Status',
      value: 'status',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Transaction ID',
      value: 'transactionId',
      type: TABLE_CELL_TYPE.text
    },
    {
      label: 'Time',
      id: uuidv4(),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Amount',
      value: 'amount',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'TransactionType',
      value: 'transactionType',
      type: TABLE_CELL_TYPE.text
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

  const tableColumnsForHostBets = [
    {
      id: uuidv4(),
      label: 'ID',
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('hostId'),
      value: 'actioneeId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Bet ID',
      value: 'betId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Wallet ID',
      value: 'targetWalletId',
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
      label: 'Payment Method',
      value: 'paymentMethod',
      type: TABLE_CELL_TYPE.text
    },
    {
      label: 'Time',
      id: uuidv4(),
      value: 'createdAt',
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

  const handleFetchHostDetails = () => {
    dispatch(fetchHostDetails(hostId))
  }

  useEffect(() => {
    dispatch(
      fetchHostTipTransactions({
        limit: rowsPerPage,
        offset: 0,
        hostId: hostId,
        transactionType: 'tip_credit'
      })
    )
  }, [])

  useEffect(() => {
    if (allHostTransactions) {
      setCurrentPageRows(allHostTransactions?.rows)
    }
  }, [allHostTransactions])

  useEffect(() => {
    if (hostId) {
      handleFetchHostDetails()
    }
    // eslint-disable-next-line
  }, [hostId])

  useEffect(() => {
    const filteredSearchValues = filterValues(filtersForHostBet)
    dispatch(
      fetchHostTransactions({
        limit: rowsPerPage,
        offset: 0,
        actioneeId: hostId,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (allHostBetTransactions) {
      setCurrentPageRowsForHostBets(allHostBetTransactions?.rows)
    }
  }, [allHostBetTransactions])

  useEffect(() => {
    dispatch(fetchAllLiveStreams({
      limit: rowsPerPage,
      offset: 0,
      hostId: hostId
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allLiveStreams) {
      setCurrentPageRowsForLiveStreams(allLiveStreams?.rows)
    }
  }, [allLiveStreams])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filtersForHostTip)
      dispatch(
        fetchHostTipTransactions({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          hostId: hostId,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filtersForHostTip)
    dispatch(
      fetchHostTipTransactions({
        limit,
        offset: 0,
        hostId: hostId,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const pageChangeHandlerForHostBets = (_, value) => {
    const newChangedPage = value - 1
    if (currentPageForHostBets !== newChangedPage) {
      const filteredSearchValues = filterValues(filtersForHostBet)
      dispatch(
        fetchHostTransactions({
          limit: rowsPerPageForHostBets,
          offset: newChangedPage * rowsPerPageForHostBets,
          actioneeId: hostId,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPageForHostBets(newChangedPage)
    }
  }

  const pageChangeHandlerForLiveStreams = (_, value) => {
    const newChangedPage = value - 1
    if (currentPageForLiveStreams !== newChangedPage) {
      dispatch(fetchAllLiveStreams({
        limit: rowsPerPageForLiveStreams,
        offset: newChangedPage * rowsPerPageForLiveStreams,
        hostId: hostId
      }))
      setCurrentPageRowsForLiveStreams(newChangedPage)
    }
  }

  const onSearchHandler = () => {
    const filteredSearchValues = filterValues(filtersForHostBet)
    dispatch(
      fetchHostTransactions({
        limit: rowsPerPageForHostBets,
        offset: 0,
        actioneeId: hostId,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPageForHostBets(0)
  }

  const onSearchHandlerForHostTip = () => {
    const filteredSearchValues = filterValues(filtersForHostTip)
    dispatch(
      fetchHostTipTransactions({
        limit: rowsPerPageForHostBets,
        offset: 0,
        hostId: hostId,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPageForHostBets(0)
  }

  const onResetFilterHandler = () => {
    const filteredSearchValues = filterValues(initialFilterForHostBet)
    dispatch(
      fetchHostTransactions({
        limit: rowsPerPageForHostBets,
        offset: 0,
        actioneeId: hostId,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPageForHostBets(0)
    setFiltersForHostBet(initialFilterForHostBet)
  }

  const onResetFilterHandlerForHostTip = () => {
    const filteredSearchValues = filterValues(initialFilterForHostTip)
    dispatch(
      fetchHostTipTransactions({
        limit: rowsPerPage,
        offset: 0,
        hostId: hostId,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
    setFiltersForHostTip(initialFilterForHostTip)
  }

  const handleRowChangeForHostBets = (e) => {
    const limit = e.target.value
    setRowsPerPageForHostBets(limit)
    setCurrentPageForHostBets(0)
    const filteredSearchValues = filterValues(filtersForHostBet)
    dispatch(
      fetchHostTransactions({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handleRowChangeForLiveStreams = (e) => {
    const limit = e.target.value
    setRowsPerPageForLiveStreams(limit)
    setCurrentPageForLiveStreams(0)
    dispatch(fetchAllLiveStreams({
      limit,
      offset: 0,
      hostId: hostId
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleDialogCloseForLiveStreams = (value) => {
    setOpenDialogForLiveStreams(false)
  }

  const remove2FAHandler = () => {
    dispatch(removePlayerMFA({
      hostId,
      onSuccess: () => { dispatch(fetchHostDetails(hostId)) },
      handleDialogClose
    }))
  }

  const depositAmountHandler = () => {
    setDepositLoading(true)
    dispatch(depositManualAmount({
      data: { hostId, walletId: selectedWallet, amount },
      onComplete: () => {
        setAmount(0.0000)
        setSelectedWallet(null)
        setDepositLoading(false)
        setOpenManualDepositDialog(false)
      }
    }))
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
      hostId: hostId
    }))
  }

  const handleCreateNewLiveStream = () => {
    if (addedVideos.length === 1 && meetingName.trim()) {
      const data = new FormData()
      data.append('videoFile', addedVideos[0])
      data.append('meetingName', meetingName)
      data.append('hostId', hostId)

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
        id: selectedLiveStream.id,
        status: !selectedLiveStream.isLiveStreamActive
      },
      handleDialogClose,
      onSuccess: refetchLiveStreamsList
    }))
  }

  const handleSettleHostTips = () => {
    dispatch(settleHostTips({
      data: {
        hostId: String(hostId)
      },
      onSuccess: () => {
        handleFetchHostDetails()
        dispatch(fetchHostSettledTipTransactionsList({ hostId }))
      }
    }))
  }

  useEffect(() => {
    // dispatch(fetchHostUnSettledTips({ hostId }))
    dispatch(fetchHostSettledTipTransactionsList({ hostId }))
  }, [])

  return {
    handleDialogClose,
    remove2FAHandler,
    setOpenDialog,
    setSelectedWallet,
    setAmount,
    depositAmountHandler,
    setOpenManualDepositDialog,
    pageChangeHandler,
    handleRowChange,
    onSearchHandler,
    onResetFilterHandler,
    pageChangeHandlerForHostBets,
    handleRowChangeForHostBets,
    handleFilters,
    handleChange,
    handleFiltersForTipsTransactions,
    onSearchHandlerForHostTip,
    onResetFilterHandlerForHostTip,
    handleOpenDialogForCreateNew,
    handleCloseDialogForCreateNew,
    handleCreateNewLiveStream,
    setAddedVideos,
    setMeetingName,
    handleRowChangeForLiveStreams,
    pageChangeHandlerForLiveStreams,
    deleteStreamHandler,
    updateStatusHandler,
    deleteOrDisableHandler,
    setOpenDialogForLiveStreams,
    handleDialogCloseForLiveStreams,
    value,
    t,
    hostId,
    navigate,
    hostDetail: hostDetail?.result,
    playerDetailLoading,
    openDialog,
    amount,
    depositLoading,
    openManualDepositDialog,
    allHostTransactions,
    tableColumns,
    currentPageRows,
    currentPage,
    rowsPerPage,
    tableColumnsForHostBets,
    transactionTypeFilterOptions,
    currentPageRowsForHostBets,
    rowsPerPageForHostBets,
    loading,
    allHostBetTransactions,
    filtersForHostBet,
    filtersForHostTip,
    transactionTypeFilterOptionsForTip,
    openDialogCreateNew,
    meetingName,
    addedVideos,
    tableColumnsForLiveStreams,
    allLiveStreams,
    rowsPerPageForLiveStreams,
    currentPageRowsForLiveStreams,
    openDialogForLiveStreams,
    loadingForLiveStreams,
    currentPageForLiveStreams,
    handleSettleHostTips,
    hostUnSettledTips,
    hostSettledTipsTransactions
  }
}
