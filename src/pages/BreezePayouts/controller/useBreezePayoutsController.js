import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import {
  fetchAllBreezePayouts,
  releaseBreezePayout,
  declineBreezePayout
} from 'redux-thunk/thunk/transactions'
import { stopServerService, isServerActiveService } from 'network/services/admins.service'

const initialFilter = {
  status: null
}

export const useBreezePayoutsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const allBreezePayouts = useSelector(state => state.transactions.allBreezePayouts)
  const loading = useSelector(state => state.loader.tableLoader)
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedPayoutId, setSelectedPayoutId] = useState(null)
  const [declineReason, setDeclineReason] = useState('')
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [filters, setFilters] = useState(initialFilter)
  const [releaseMode, setReleaseMode] = useState('MANUAL')
  const [modeLoading, setModeLoading] = useState(false)

  const payoutActionHandler = (paymentGatewayTxnId, action) => {
    if (action === 'release') {
      dispatch(releaseBreezePayout({ paymentGatewayTxnId, onSuccess: fetchAllData }))
    } else {
      setSelectedPayoutId(paymentGatewayTxnId)
      setOpenDialog({ show: true })
    }
  }

  const statusFilterOption = [
    { id: uuidv4(), label: 'All', value: null },
    { id: uuidv4(), label: 'Created', value: 'created' },
    { id: uuidv4(), label: 'Pending', value: 'pending' },
    { id: uuidv4(), label: 'Processing', value: 'processing' },
    { id: uuidv4(), label: 'Completed', value: 'completed' },
    { id: uuidv4(), label: 'Cancelled', value: 'cancelled' },
    { id: uuidv4(), label: 'Expired', value: 'expired' },
    { id: uuidv4(), label: 'Refunded', value: 'refunded' }
  ]

  const tableColumns = [
    {
      id: uuidv4(),
      label: 'Transaction ID',
      value: 'transactionId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Username',
      value: 'userName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Email',
      value: 'email',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Amount (SC)',
      value: 'amount',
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
      label: 'Balance Deducted',
      value: 'balanceDeducted',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Comments',
      value: 'comments',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Requested At',
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: 'Action',
      value: 'status',
      onClick: payoutActionHandler,
      type: TABLE_CELL_TYPE.breezePayoutAction
    }
  ]

  useEffect(() => {
    fetchAllData()
    // Load current release mode
    isServerActiveService().then(res => {
      if (res?.payoutReleaseMethod) {
        setReleaseMode(res.payoutReleaseMethod)
      }
    }).catch(() => {})
  }, [])

  useEffect(() => {
    if (allBreezePayouts) {
      const formattedData = (allBreezePayouts.rows || []).map(payout => ({
        ...payout,
        userName: payout.user?.userName || '-',
        email: payout.user?.email || '-',
        balanceDeducted: payout.moreDetails?.balanceDeducted ? 'Yes' : 'No'
      }))
      setCurrentPageRows(formattedData)
    }
  }, [allBreezePayouts])

  const fetchAllData = () => {
    const params = {
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage
    }
    if (filters.status) params.status = filters.status
    dispatch(fetchAllBreezePayouts(params))
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const params = { limit, offset: 0 }
    if (filters.status) params.status = filters.status
    dispatch(fetchAllBreezePayouts(params))
  }

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const params = {
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }
      if (filters.status) params.status = filters.status
      dispatch(fetchAllBreezePayouts(params))
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onSearchHandler = () => {
    setCurrentPage(0)
    const params = { limit: rowsPerPage, offset: 0 }
    if (filters.status) params.status = filters.status
    dispatch(fetchAllBreezePayouts(params))
  }

  const onResetFilterHandler = () => {
    setFilters(initialFilter)
    setCurrentPage(0)
    dispatch(fetchAllBreezePayouts({ limit: rowsPerPage, offset: 0 }))
  }

  const handleDialogClose = () => {
    setOpenDialog({ show: false })
    setSelectedPayoutId(null)
    setDeclineReason('')
  }

  const onDeclineSuccess = () => {
    fetchAllData()
    setOpenDialog({ show: false })
    setDeclineReason('')
  }

  const handleDeclineRequest = () => {
    dispatch(declineBreezePayout({
      paymentGatewayTxnId: selectedPayoutId,
      reason: declineReason,
      onSuccess: onDeclineSuccess
    }))
  }

  const handleModeToggle = async () => {
    const newMode = releaseMode === 'MANUAL' ? 'AUTOMATIC' : 'MANUAL'
    setModeLoading(true)
    try {
      await stopServerService({ payoutReleaseMethod: newMode })
      setReleaseMode(newMode)
    } catch (err) {
      console.error('Failed to update release mode:', err)
    }
    setModeLoading(false)
  }

  return {
    t,
    loading,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    pageChangeHandler,
    allBreezePayouts,
    openDialog,
    handleDialogClose,
    handleDeclineRequest,
    declineReason,
    setDeclineReason,
    releaseMode,
    handleModeToggle,
    modeLoading
  }
}
