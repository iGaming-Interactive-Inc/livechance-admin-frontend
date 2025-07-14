import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLoginLogs } from 'redux-thunk/thunk/players'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { v4 as uuidv4 } from 'uuid'
import { useTranslation } from 'react-i18next'

const initialFilter = {
  userId: '',
  startDate: null,
  endDate: null,
  loginIp: '',
  deviceType: '',
  userName: ''
}

export const useLoginLogsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [filter, setFilters] = useState(initialFilter)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const { loginLogs, loginLogsCount } = useSelector((state) => state.players)
  const loading = useSelector((state) => state.loader.tableLoader)

  const loginLogsColumns = [
    {
      id: uuidv4(),
      label: t('logintime'),
      value: 'loginTime',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('playerId'),
      value: 'userId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('playerNickname'),
      value: 'userName',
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
      label: t('deviceType'),
      value: 'deviceType',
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
      label: t('vipLevel'),
      value: 'vipLevel',
      type: TABLE_CELL_TYPE.text
    }
  ]

  const deviceTypeFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('ios'), value: 'ios' },
    { id: uuidv4(), label: t('android'), value: 'android' },
    { id: uuidv4(), label: t('windows'), value: 'windows' },
    { id: uuidv4(), label: t('linux'), value: 'linux' }
  ]

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    const filterObject = filterValues(filter)
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchLoginLogs({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filterObject)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    const filterObject = filterValues(filter)
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchLoginLogs({
        limit,
        offset: 0,
        ...getValidFilters(filterObject)
      })
    )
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

  useEffect(() => {
    dispatch(
      fetchLoginLogs({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (loginLogs) {
      setCurrentPageRows(loginLogs)
    }
  }, [loginLogs])

  const handleFilters = (filterKey, filterValue) => {
    if (
      filterKey === 'loginIp' ||
      filterKey === 'userId' ||
      filterKey === 'userName'
    ) {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const onResetFilterHandler = () => {
    dispatch(fetchLoginLogs())
    setFilters(initialFilter)
  }

  const searchHandler = () => {
    const filterObject = filterValues(filter)
    dispatch(
      fetchLoginLogs({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filterObject)
      })
    )
  }

  return {
    t,
    loginLogsColumns,
    loginLogs,
    filter,
    searchHandler,
    datePickerHandler,
    handleFilters,
    onResetFilterHandler,
    deviceTypeFilterOption,
    currentPageRows,
    setCurrentPageRows,
    currentPage,
    setCurrentPage,
    rowsPerPage,
    setRowsPerPage,
    pageChangeHandler,
    handleRowChange,
    loginLogsCount,
    loading
  }
}
