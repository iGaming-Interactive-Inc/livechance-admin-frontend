import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchSportsbookGames, updateGameStatus } from 'redux-thunk/thunk/gameSetting'

const initialFilter = {
  name: '',
  type: '',
  gameId: '',
  aggregatorName: '',
  providerName: ''
}

export const useGamesController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allGamesData = useSelector(
    (state) => state.gameSetting.sportsbookGames
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const [selectedGame, setSelectedGame] = useState(null)
  const [openDialog, setOpenDialog] = useState({ show: false })

  const enableDisableHandler = (data, action) => {
    setSelectedGame(data)
    if (action === ACTION_TYPE.delete) {
      const title = data.status ? t('disableGame') : t('enableGame')

      const message = data.status
        ? t('doYouWantToDeactivateThisGame')
        : t('doYouWantToActivateThisGame')
      setOpenDialog({ show: true, message, title })
    }
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('gameId'),
      value: 'gameId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('gameName'),
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Basic RTP',
      value: 'basicRtp',
      type: TABLE_CELL_TYPE.text
    },

    {
      id: uuidv4(),
      label: 'Provider Name',
      value: 'GameProvider',
      key: 'name',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: 'Aggregator Name',
      value: 'GameAggregator',
      key: 'name',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: 'Type',
      value: 'type',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Image',
      value: 'img',
      type: TABLE_CELL_TYPE.image
    },
    {
      id: uuidv4(),
      label: 'Demo',
      value: 'demo',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: 'Device',
      value: 'device',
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
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('action'),
      activeKey: 'status',
      type: TABLE_CELL_TYPE.actionEnableDisableCell,
      onClick: enableDisableHandler
    }
  ]

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const updateStatusHandler = () => {
    dispatch(
      updateGameStatus({
        data: {
          gameId: selectedGame.gameId,
          status: !selectedGame.status
        },
        handleDialogClose,
        onSuccess: refetchGamesList
      })
    )
  }
  const refetchGamesList = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchSportsbookGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchSportsbookGames({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchSportsbookGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (allGamesData) {
      setCurrentPageRows(allGamesData.rows)
    }
  }, [allGamesData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        fetchSportsbookGames({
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
      fetchSportsbookGames({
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
      fetchSportsbookGames({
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
    allGamesData,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    handleDialogClose,
    openDialog,
    updateStatusHandler
  }
}
