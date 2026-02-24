import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { v4 as uuidv4 } from 'uuid'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { filterValues, getValidFilters } from 'utils/common-function/index'
import { getIBankrollTransactionLogs } from 'redux-thunk/thunk/systemManagement.js/ibankrollTransactionLogs'
import { downloadIBankrollTransactionLogs } from 'network/services/systemManagement/ibankrollTransactionLogs'

const initialFilter = {
  userId: '',
  transactionId: '',
  status: '',
  type: '',
  currency: '',
  whitelisted: '',
  startDate: null,
  endDate: null
}

export const useIBankrollTransactionLogsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { ibankrollTransactionLogs } = useSelector((state) => state.systemMgmt)
  const loading = useSelector((state) => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const whitelistedOptions = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: 'Yes', value: 'true' },
    { id: uuidv4(), label: 'No', value: 'false' }
  ]

  const tableColumns = [
    { id: uuidv4(), label: t('createdAt'), value: 'createdAt', type: TABLE_CELL_TYPE.date },
    { id: uuidv4(), label: 'Kafka Topic', value: 'kafkaTopic', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Kafka Key', value: 'kafkaKey', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'User ID', value: 'userId', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Whitelisted', value: 'whitelisted', type: TABLE_CELL_TYPE.whitelisted },
    { id: uuidv4(), label: 'Transaction ID', value: 'transactionId', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Message ID', value: 'messageId', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('amount'), value: 'amount', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: t('currency'), value: 'currency', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('type'), value: 'type', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('status'), value: 'status', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Transaction Timestamp', value: 'transactionUnixTimestamp', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Processed Amount', value: 'processedAmount', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: 'Processed Currency', value: 'processedCurrency', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Payment Method', value: 'paymentMethod', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Payment Provider', value: 'paymentProvider', type: TABLE_CELL_TYPE.text },
    // { id: uuidv4(), label: 'Metadata', value: 'metadata', type: TABLE_CELL_TYPE.longText },
    // { id: uuidv4(), label: 'Payload', value: 'payload', type: TABLE_CELL_TYPE.longText }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      getIBankrollTransactionLogs({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      getIBankrollTransactionLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (ibankrollTransactionLogs?.logs?.rows) {
      const formattedRows = ibankrollTransactionLogs.logs.rows.map(row => ({
        ...row,
        payload: row?.payload ? JSON.stringify(row.payload) : '',
        metadata: row?.metadata ? JSON.stringify(row.metadata) : ''
      }))
      setCurrentPageRows(formattedRows)
    }
  }, [ibankrollTransactionLogs?.logs])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        getIBankrollTransactionLogs({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const datePickerHandler = ([startDate, endDate]) => {
    setFilters((prevState) => ({
      ...prevState,
      startDate,
      endDate
    }))
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const onSearchHandler = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      getIBankrollTransactionLogs({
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
      getIBankrollTransactionLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  const onDownloadCsv = async () => {
    const filteredSearchValues = filterValues(filters)
    const hasDateRange = Boolean(filteredSearchValues.startDate && filteredSearchValues.endDate)

    const params = {
      ...getValidFilters(filteredSearchValues)
    }

    if (!hasDateRange) {
      const confirmed = window.confirm('Download without date range? This may be large.')
      if (!confirmed) return
      params.confirmFullDownload = true
    }

    const response = await downloadIBankrollTransactionLogs(params)
    const blob = new Blob([response.file], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url

    const contentDisposition = response.headers?.['content-disposition']
    const fileNameMatch = contentDisposition && contentDisposition.match(/filename=\"?([^\";]+)\"?/)
    link.download = fileNameMatch?.[1] || 'ibankroll_transaction_logs.csv'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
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
    pageChangeHandler,
    allLogs: ibankrollTransactionLogs?.logs,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    datePickerHandler,
    whitelistedOptions,
    onDownloadCsv
  }
}
