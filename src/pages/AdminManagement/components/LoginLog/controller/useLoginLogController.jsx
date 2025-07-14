import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { getAdminLoginLogs } from 'redux-thunk/thunk/systemManagement.js/loginLog'
import { useTranslation } from 'react-i18next'

const initialFilter = {
  name: '',
  loginIp: '',
  startDate: null,
  endDate: null,
  loginDeviceCode: ''
}

export const useLoginLogController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { adminLoginLogs } = useSelector((state) => state.systemMgmt)
  const loading = useSelector((state) => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('adminId'),
      value: 'adminUserId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('adminName'),
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('loginIp'),
      value: 'loginIp',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('device'),
      value: 'device',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('deviceType'),
      value: 'deviceType',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('loginDeviceCode'),
      value: 'loginDeviceCode',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('loginTime'),
      value: 'loginTime',
      type: TABLE_CELL_TYPE.date
    }
  ]

  const handleRowChange = (e) => {
    const searchFilters = filterValues(filters)
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      getAdminLoginLogs({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    const searchFilters = filterValues(filters)
    dispatch(
      getAdminLoginLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }, [])

  useEffect(() => {
    if (adminLoginLogs?.loginLogs) {
      setCurrentPageRows(adminLoginLogs?.loginLogs?.rows)
    }
  }, [adminLoginLogs?.loginLogs])

  const pageChangeHandler = (_, value) => {
    const searchFilters = filterValues(filters)
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        getAdminLoginLogs({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const datePickerHandler = ([startDate, endDate]) => {
    setFilters((prevState) => {
      return {
        ...prevState,
        startDate,
        endDate
      }
    })
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const onSearchHandler = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      getAdminLoginLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    const searchFilters = filterValues(initialFilter)
    dispatch(
      getAdminLoginLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    setCurrentPage(0)
    setFilters(() => initialFilter)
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
    allAdminsData: adminLoginLogs?.loginLogs,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    datePickerHandler
  }
}
