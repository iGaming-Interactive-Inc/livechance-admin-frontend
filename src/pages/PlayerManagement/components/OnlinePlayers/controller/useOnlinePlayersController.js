import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { v4 as uuidv4 } from 'uuid'
import { fetchOnlinePlayers } from 'redux-thunk/thunk/players'
import { useTranslation } from 'react-i18next'

const initialFilter = {
  userId: '',
  signInIp: '',
  // game: "all",
  userName: '',
  level: ''
}

export const useOnlinePlayerController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [filter, setFilters] = useState(initialFilter)
  const { onlinePlayers, onlineUsersCount } = useSelector(
    (state) => state.players
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  // const gamesFilterOption = [
  //   { id: uuidv4(), label: "All", value: "all" },
  //   { id: uuidv4(), label: "Dice", value: "dice" },
  //   { id: uuidv4(), label: "PUBG", value: "pubg" },
  //   { id: uuidv4(), label: "Asphalt-5", value: "asphalt" },
  // ];

  const onlinePlayersColumns = [
    {
      id: uuidv4(),
      label: t('playerId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('playerName'),
      value: 'userName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('location'),
      value: 'countryCode',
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
      label: t('vipLevel'),
      value: 'vipLevel',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('registrationTime'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('lastLoginIp'),
      value: 'signInIp',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('lastLoginTime'),
      value: 'lastLogin',
      type: TABLE_CELL_TYPE.date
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
        fetchOnlinePlayers({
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
      fetchOnlinePlayers({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchOnlinePlayers({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (onlinePlayers) {
      setCurrentPageRows(onlinePlayers)
    }
  }, [onlinePlayers])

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
      fetchOnlinePlayers({
        limit: rowsPerPage,
        offset: 0
      })
    )
    setFilters(initialFilter)
  }

  const searchHandler = () => {
    const searchFilters = filterValues(filter)
    dispatch(
      fetchOnlinePlayers({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  return {
    t,
    onlinePlayersColumns,
    filter,
    searchHandler,
    handleFilters,
    onResetFilterHandler,
    // gamesFilterOption,
    onlinePlayers,
    pageChangeHandler,
    currentPage,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    setCurrentPageRows,
    loading,
    onlineUsersCount
  }
}
