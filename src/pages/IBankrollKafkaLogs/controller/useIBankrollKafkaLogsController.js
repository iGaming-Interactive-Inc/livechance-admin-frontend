import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { v4 as uuidv4 } from 'uuid'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { filterValues, getValidFilters } from 'utils/common-function/index'
import { getIBankrollKafkaLogs } from 'redux-thunk/thunk/systemManagement.js/ibankrollKafkaLogs'
import { downloadIBankrollKafkaLogs } from 'network/services/systemManagement/ibankrollKafkaLogs'

const initialFilter = {
  userId: '',
  username: '',
  betId: '',
  status: '',
  type: '',
  provider: '',
  currency: '',
  whitelisted: '',
  startDate: null,
  endDate: null
}

export const useIBankrollKafkaLogsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { ibankrollKafkaLogs } = useSelector((state) => state.systemMgmt)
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
    { id: uuidv4(), label: t('username'), value: 'username', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Whitelisted', value: 'whitelisted', type: TABLE_CELL_TYPE.whitelisted },
    { id: uuidv4(), label: 'Bet ID', value: 'betId', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Transaction ID', value: 'ibankrollId', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('amount'), value: 'amount', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: 'Payout', value: 'payout', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: t('currency'), value: 'currency', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('type'), value: 'type', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('status'), value: 'status', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: t('provider'), value: 'provider', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Game Name', value: 'gameName', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Bet Placed Timestamp', value: 'betPlacedUnixTimestamp', type: TABLE_CELL_TYPE.text },
    { id: uuidv4(), label: 'Balance Before', value: 'balanceBefore', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: 'Balance After', value: 'balanceAfter', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: 'Edge', value: 'edge', type: TABLE_CELL_TYPE.number },
    { id: uuidv4(), label: 'Provider Type', value: 'providerType', type: TABLE_CELL_TYPE.text },
    // { id: uuidv4(), label: t('active'), value: 'active', type: TABLE_CELL_TYPE.text },
    // { id: uuidv4(), label: 'Payload', value: 'payload', type: TABLE_CELL_TYPE.longText },
    // { id: uuidv4(), label: 'Metadata', value: 'metadata', type: TABLE_CELL_TYPE.longText }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      getIBankrollKafkaLogs({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      getIBankrollKafkaLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (ibankrollKafkaLogs?.logs?.rows) {
      const formattedRows = ibankrollKafkaLogs.logs.rows.map(row => ({
        ...row,
        payload: row?.payload ? JSON.stringify(row.payload) : '',
        metadata: row?.metadata ? JSON.stringify(row.metadata) : ''
      }))
      setCurrentPageRows(formattedRows)
    }
  }, [ibankrollKafkaLogs?.logs])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        getIBankrollKafkaLogs({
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
      getIBankrollKafkaLogs({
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
      getIBankrollKafkaLogs({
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

    const response = await downloadIBankrollKafkaLogs(params)
    const blob = new Blob([response.file], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url

    const contentDisposition = response.headers?.['content-disposition']
    const fileNameMatch = contentDisposition && contentDisposition.match(/filename="?([^";]+)"?/)
    link.download = fileNameMatch?.[1] || 'ibankroll_casino_logs.csv'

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
    allLogs: ibankrollKafkaLogs?.logs,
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
