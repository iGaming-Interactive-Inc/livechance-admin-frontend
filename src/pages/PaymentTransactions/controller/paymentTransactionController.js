import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllPaymentTransactions } from 'redux-thunk/thunk/transactions'
import { exportToXLSX } from 'helpers/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchAllCurrency } from 'redux-thunk/thunk/gameSetting'

const initialFilter = {
  userName: '',
  transactionId: '',
  search: '',
  status: '',
  sortingBy: 'createdAt',
  sortingOrder: 'DESC',
  transactionType: '',
  currencyCode: ''
}

export const usePaymentTransactionController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const allTransactionsData = useSelector(state => state.transactions.allPaymentTransactions)
  const loading = useSelector(state => state.loader.tableLoader)
  const { allCurrencies } = useSelector(state => state.gameSetting)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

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
      value: 'targetWallet',
      value2: 'sourceWallet',
      key: 'currency',
      subKey: 'code',
      type: TABLE_CELL_TYPE.nestedObjectWallet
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

  useEffect(() => {
    if (!allCurrencies?.length) {
      dispatch(fetchAllCurrency())
    }
  }, [allCurrencies?.length])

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

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllPaymentTransactions({
      limit,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
  }

  useEffect(() => {
    dispatch(fetchAllPaymentTransactions({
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
      dispatch(fetchAllPaymentTransactions({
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
    dispatch(fetchAllPaymentTransactions({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchAllPaymentTransactions({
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
    allTransactionsData,
    currencyFilterOption
  }
}
