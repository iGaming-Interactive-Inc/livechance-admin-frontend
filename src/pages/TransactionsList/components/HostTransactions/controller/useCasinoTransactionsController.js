import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchHostTransactions } from 'redux-thunk/thunk/gameSetting'

const initialFilter = {
  // transactionId: '',
  // gameId: '',
  // actionType: '',
  // actioneeId: '',
  transactionType: ''
  // eventId: ''
}

export const useCasinoTransactionsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allCasinoTransactions = useSelector(
    (state) => state.gameSetting.hostTransactions
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const transactionTypeFilterOptions = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: 'Bet', value: 'bet' },
    { id: uuidv4(), label: 'Win', value: 'win' }
  ]

  // const actionTypeFilterOptions = [
  //   { id: uuidv4(), label: t('all'), value: '' },
  //   { id: uuidv4(), label: 'Win', value: 'Win' },
  //   { id: uuidv4(), label: 'Lose', value: 'Lose' },
  //   { id: uuidv4(), label: 'Bet Placing', value: 'betPlacing' },
  //   { id: uuidv4(), label: 'Bet Placing Abort', value: 'betPlacingAbort' },
  //   { id: uuidv4(), label: 'Bet Single', value: 'betSingle' },
  //   { id: uuidv4(), label: 'Bet Express', value: 'betExpress' },
  //   { id: uuidv4(), label: 'Bet System', value: 'betSystem' },
  //   { id: uuidv4(), label: 'Cancel', value: 'cancel' },
  //   { id: uuidv4(), label: 'Cash Out Simple', value: 'cashOutSimple' },
  //   { id: uuidv4(), label: 'Tip', value: 'Tip' },
  //   { id: uuidv4(), label: 'Bet Payed Abort', value: 'BetPayedAbort' }
  // ]

  const tableColumns = [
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

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchHostTransactions({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchHostTransactions({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (allCasinoTransactions) {
      setCurrentPageRows(allCasinoTransactions.rows)
    }
  }, [allCasinoTransactions])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        fetchHostTransactions({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const onSearchHandler = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchHostTransactions({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    const filteredSearchValues = filterValues(initialFilter)
    dispatch(
      fetchHostTransactions({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  return {
    t,
    loading,
    navigate,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    setCurrentPageRows,
    setCurrentPage,
    pageChangeHandler,
    allCasinoTransactions,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    transactionTypeFilterOptions
    // actionTypeFilterOptions
  }
}
