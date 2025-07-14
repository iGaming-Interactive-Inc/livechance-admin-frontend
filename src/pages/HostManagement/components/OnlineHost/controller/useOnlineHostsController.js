import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { v4 as uuidv4 } from 'uuid'
import { useTranslation } from 'react-i18next'
import { fetchOnlineHosts } from 'redux-thunk/thunk/hosts'

const initialFilter = {
  userId: '',
  signInIp: '',
  // game: "all",
  userName: '',
  level: ''
}

export const useOnlineHostController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [filter, setFilters] = useState(initialFilter)
  // const { onlinePlayers, onlineUsersCount } = useSelector(
  //   (state) => state.players
  // )
  const { onlineHosts, onlineHostsCount } = useSelector(state => state.hosts)
  const loading = useSelector((state) => state.loader.tableLoader)
  // const gamesFilterOption = [
  //   { id: uuidv4(), label: "All", value: "all" },
  //   { id: uuidv4(), label: "Dice", value: "dice" },
  //   { id: uuidv4(), label: "PUBG", value: "pubg" },
  //   { id: uuidv4(), label: "Asphalt-5", value: "asphalt" },
  // ];

  const onlineHostsColumns = [
    {
      id: uuidv4(),
      label: t('hostId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('hostName'),
      value: 'userName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('email'),
      value: 'email',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('active'),
      value: 'isLiveStreamingActive',
      type: TABLE_CELL_TYPE.status
    }
  ]

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    const searchFilters = filterValues(filter)
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchOnlineHosts({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    const searchFilters = filterValues(filter)
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchOnlineHosts({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchOnlineHosts({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (onlineHosts) {
      setCurrentPageRows(onlineHosts)
    }
  }, [onlineHosts])

  const handleFilters = (filterKey, filterValue) => {
    if (
      filterKey === 'signInIp' ||
      filterKey === 'userId' ||
      filterKey === 'userName' ||
      filterKey === 'level'
    ) {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const onResetFilterHandler = () => {
    dispatch(
      fetchOnlineHosts({
        limit: rowsPerPage,
        offset: 0
      })
    )
    setFilters(initialFilter)
  }

  const searchHandler = () => {
    const searchFilters = filterValues(filter)
    dispatch(
      fetchOnlineHosts({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  return {
    t,
    onlineHostsColumns,
    filter,
    searchHandler,
    handleFilters,
    onResetFilterHandler,
    // gamesFilterOption,
    pageChangeHandler,
    currentPage,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    setCurrentPageRows,
    loading,
    onlineHosts,
    onlineHostsCount
  }
}
