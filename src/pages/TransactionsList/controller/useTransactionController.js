import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllTransactions } from 'redux-thunk/thunk/transactions'
import { exportToXLSX } from 'helpers/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'

const initialFilter = {
  search: '',
  status: '',
  sortingBy: 'createdAt',
  userName: '',
  actioneeId: '',
  sortingOrder: 'DESC',
  transactionType: '',
  currencyCode: ''
}

export const useTransactionController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const allTransactionsData = useSelector(state => state.transactions.allTransactions)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const tableColumns = [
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

  // const currencyFilterOption = [
  //   { id: uuidv4(), label: 'All', value: '' },
  //   { id: uuidv4(), label: 'BRL', value: 'BRL' },
  // { id: uuidv4(), label: 'ETH', value: 'ETH' },
  // { id: uuidv4(), label: 'USDT', value: 'USDT' },
  // { id: uuidv4(), label: 'LTCT', value: 'LTCT' }
  // ]

  const sortingByFilterOption = [
    { id: uuidv4(), label: t('createdAt'), value: 'createdAt' },
    { id: uuidv4(), label: t('amount'), value: 'amount' }
  ]

  const sortingOrderFilterOption = [
    { id: uuidv4(), label: t('ascending'), value: 'ASC' },
    { id: uuidv4(), label: t('descending'), value: 'DESC' }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllTransactions({
      limit,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
  }

  useEffect(() => {
    dispatch(fetchAllTransactions({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allTransactionsData) {
      const formattedData = allTransactionsData.rows.map(transaction => ({
        ...transaction,
        currency: transaction?.sourceWallet?.currency?.code || transaction?.targetWallet?.currency?.code
      }))
      setCurrentPageRows(formattedData)
    }
  }, [allTransactionsData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllTransactions({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(filterValues(filters))
      }))
      setCurrentPage(newChangedPage)
    }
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

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onSearchHandler = () => {
    dispatch(fetchAllTransactions({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchAllTransactions({
      limit: rowsPerPage,
      offset: 0
    }))
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  return {
    t,
    onDownloadReport,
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
    // currencyFilterOption,
    sortingByFilterOption,
    transactionTypeFilterOption,
    sortingOrderFilterOption,
    pageChangeHandler,
    allTransactionsData
  }
}
