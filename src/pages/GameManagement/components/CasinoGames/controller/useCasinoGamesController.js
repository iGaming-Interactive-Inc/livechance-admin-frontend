import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, providerType, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchCasinoGames, loadCasinoGames, updateCasinoGameProviderType, updateCasinoGameStatus, updateCasinoGameRtp } from 'redux-thunk/thunk/gameSetting'

export const useCasinoGamesController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allCasinoGamesData = useSelector(
    (state) => state.gameSetting.casinoGamesList
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [gameLoadLoader, setGameLoadLoader] = useState(false)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedGame, setSelectedGame] = useState(null)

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
      label: 'Game Id',
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('name'),
      value: 'gameName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('gameCategory'),
      value: 'gameCategory',
      parent: 'gameCategory',
      key: 'gameCategory',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('provider'),
      value: 'provider',
      key: 'name',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('rtp'),
      value: 'rtp',
      key: 'rtp',
      type: TABLE_CELL_TYPE.updateTextClickable,
      onClick: (row) => updateRtpHandler(row)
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
    },
    {
      id: uuidv4(),
      label: t('providerType'),
      type: TABLE_CELL_TYPE.dropdownOptions,
      value: 'providerTypeId', // key from row
      defaultValue: 'pending',
      options: providerType,
      onChange: (data,row) => {
        updateProviderTypeHandler(data,row)
      }
    }

  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchCasinoGames({
        limit,
        offset: 0
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (allCasinoGamesData) {
      setCurrentPageRows(allCasinoGamesData.rows)
    }
  }, [allCasinoGamesData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchCasinoGames({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const onSearchHandler = () => {
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: 0
      })
    )
    setCurrentPage(0)
  }

  const refetchCasinoGamesList = () => {
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: currentPage * rowsPerPage
      })
    )
  }

  const handleLoadNewGames = async () => {
    setGameLoadLoader(true)
    await dispatch(loadCasinoGames({ onLoadGameSuccess: refetchCasinoGamesList }))
    if (!allCasinoGamesData?.count) {
      await new Promise((resolve) => setTimeout(resolve, 3000))
      await dispatch(loadCasinoGames({ onLoadGameSuccess: refetchCasinoGamesList }))
    }
    setGameLoadLoader(false)
  }

  const handleDialogClose = () => {
    setOpenDialog(false)
  }

  const updateStatusHandler = () => {
    dispatch(
      updateCasinoGameStatus({
        data: {
          gameId: selectedGame.id,
          status: !selectedGame.status
        },
        handleDialogClose,
        onSuccess: refetchCasinoGamesList
      })
    )
  }

  const updateProviderTypeHandler = (data,row) => {
     setSelectedGame(data)
    // Map selected value to providerType id using constants
    const selected = providerType.find((pt) => pt?.id === row || pt?.name === row || pt?.value === row)
    const providerTypeId = selected?.id

    if (!providerTypeId) return

    dispatch(
      updateCasinoGameProviderType({
        data: {
          gameId: data.id,
          providerTypeId
        },
        onSuccess: refetchCasinoGamesList
      })
    )
  }

  const updateRtpHandler = (row) => {
    const current = Number(row.rtp)
    const input = window.prompt(t('rtp'), Number.isFinite(current) ? String(current) : '95')
    if (input == null) return
    const newRtp = Number(input)
    if (Number.isNaN(newRtp) || newRtp < 0 || newRtp > 100) {
      // simple validation; optionally show toast
      return
    }
    dispatch(
      updateCasinoGameRtp({
        data: { gameId: row.id, rtp: newRtp },
        onSuccess: refetchCasinoGamesList
      })
    )
  }

  return {
    t,
    loading,
    navigate,
    tableColumns,
    rowsPerPage,
    allCasinoGamesData,
    currentPage,
    currentPageRows,
    openDialog,
    gameLoadLoader,
    handleRowChange,
    setCurrentPageRows,
    setCurrentPage,
    pageChangeHandler,
    onSearchHandler,
    handleLoadNewGames,
    handleDialogClose,
    updateStatusHandler
  }
}
