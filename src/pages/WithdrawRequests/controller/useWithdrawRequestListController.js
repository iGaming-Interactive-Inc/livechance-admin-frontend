import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import {
  approveWithdrawRequest,
  fetchAllWithdrawRequests,
  rejectWithdrawRequest
} from 'redux-thunk/thunk/transactions'
import { getValidFilters } from 'utils/common-function/index'
import { fetchAllCurrency } from 'redux-thunk/thunk/gameSetting'
import { openErrorToaster } from 'utils/common-services/toaster.services'

const initialFilter = {
  search: '',
  transactionId: '',
  status: null,
  sortingBy: 'createdAt',
  sortingOrder: 'DESC',
  currencyCode: null
}

export const useWithdrawRequestListController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const allWithdrawRequests = useSelector(state => state.transactions.allWithdrawRequests)
  const loading = useSelector(state => state.loader.tableLoader)
  const { allCurrencies } = useSelector(
    (state) => state.gameSetting
  )
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedWithdrawRequestId, setSelectedWithdrawRequestId] = useState(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const withdrawRequestActionHandler = (withdrawRequestId, action) => {
    if (action === 'approve') {
      dispatch(approveWithdrawRequest({ withdrawRequestId, onSuccess: fetchAllData }))
    } else {
      setSelectedWithdrawRequestId(withdrawRequestId)
      setOpenDialog({ show: true })
    }
  }

  useEffect(() => {
    if (!allCurrencies?.length) {
      dispatch(fetchAllCurrency())
    }
  }, [allCurrencies?.length])

  const statusFilterOption = [
    { id: uuidv4(), label: t('all'), value: null },
    { id: uuidv4(), label: t('pending'), value: 'pending' },
    { id: uuidv4(), label: t('cancelled'), value: 'cancelled' },
    { id: uuidv4(), label: t('rejected'), value: 'rejected' },
    { id: uuidv4(), label: t('approved'), value: 'approved' }
  ]

  const currencyFilterOption = useMemo(() => {
    let filterOptions = [{ id: uuidv4(), label: 'All', value: null }]
    allCurrencies?.forEach(filter => {
      filterOptions = [...filterOptions, { id: uuidv4(), label: filter?.code, value: filter?.code }]
    })
    return filterOptions
  }, [allCurrencies?.length])

  const sortingByFilterOption = [
    { id: uuidv4(), label: t('createdAt'), value: 'createdAt' },
    { id: uuidv4(), label: t('amount'), value: 'amount' }
  ]

  const sortingOrderFilterOption = [
    { id: uuidv4(), label: t('ascending'), value: 'ASC' },
    { id: uuidv4(), label: t('descending'), value: 'DESC' }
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
      label: t('userName'),
      value: 'userName',
      type: TABLE_CELL_TYPE.text
    },
    // {
    //   id: uuidv4(),
    //   label: t('email'),
    //   value: 'email',
    //   type: TABLE_CELL_TYPE.text
    // },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('accountType'),
      value: 'accountType',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('accountNumber'),
      value: 'accountNumber',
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
      label: t('currency'),
      value: 'currencyCode',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('requestedAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    // {
    //   id: uuidv4(),
    //   label: t('actionedAt'),
    //   value: 'updatedAt',
    //   type: TABLE_CELL_TYPE.date
    // },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'status',
      onClick: withdrawRequestActionHandler,
      type: TABLE_CELL_TYPE.withdrawRequestAction
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllWithdrawRequests({
      limit,
      offset: 0,
      ...getValidFilters(filters)
    }))
  }

  useEffect(() => {
    dispatch(fetchAllWithdrawRequests({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filters)
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allWithdrawRequests) {
      const formattedData = allWithdrawRequests.rows.map(withdrawRequest => ({
        ...withdrawRequest,
        ...withdrawRequest.user,
        currencyCode: withdrawRequest.walletDetails.currency.code
      }))
      setCurrentPageRows(formattedData)
    }
  }, [allWithdrawRequests])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllWithdrawRequests({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(filters)
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const fetchAllData = () => {
    dispatch(fetchAllWithdrawRequests({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage,
      ...getValidFilters(filters)
    }))
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onSearchHandler = () => {
    dispatch(fetchAllWithdrawRequests({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filters)
    }))
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchAllWithdrawRequests({
      limit: rowsPerPage,
      offset: 0
    }))
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  const handleDialogClose = (value) => {
    setOpenDialog({ show: false })
    setSelectedWithdrawRequestId(null)
    setRejectionReason('')
  }

  const onRejectionSuccess = () => {
    fetchAllData()
    setOpenDialog({ show: false })
    setRejectionReason('')
  }

  const handleRejectRequest = () => {
    if (!rejectionReason) {
      openErrorToaster(dispatch, 'Rejection reason cannot be empty.')
      return
    }
    dispatch(rejectWithdrawRequest({
      withdrawRequestId: selectedWithdrawRequestId,
      comment: rejectionReason,
      onSuccess: onRejectionSuccess
    }))
  }

  return {
    t,
    loading,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    setCurrentPageRows,
    setCurrentPage,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    currencyFilterOption,
    sortingByFilterOption,
    sortingOrderFilterOption,
    pageChangeHandler,
    allWithdrawRequests,
    openDialog,
    handleDialogClose,
    handleRejectRequest,
    rejectionReason,
    setRejectionReason
  }
}
