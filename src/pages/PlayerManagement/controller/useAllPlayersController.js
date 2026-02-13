import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllPlayers, updatePlayerStatus, updateWithdrawDetails, updateWhitelistDetails } from 'redux-thunk/thunk/players'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'

const initialFilter = {
  email: '',
  affiliatedBy: '',
  referralCode: '',
  userName: '',
  firstName: '',
  lastName: '',
  status: '',
  fromRegistration: null,
  toRegistration: null
}

export const useAllPlayersController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const allPlayersData = useSelector((state) => state.players.allPlayers)
  const loading = useSelector((state) => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const playerStatusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('active'), value: true },
    { id: uuidv4(), label: t('inactive'), value: false }
  ]

  const editOrDisableHandler = (data, action) => {
    setSelectedPlayer(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/users/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? t('disablePlayer') : t('enablePlayer')

      const message = data.active
        ? t('doYouWantToDeactivateThisPlayer')
        : t('doYouWantToActivateThisPlayer')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      navigate(`/users/${data.id}/details`, { state: data })
    }
  }

  const datePickerHandler = ([fromRegistration, toRegistration]) => {
    setFilters((prevState) => {
      return {
        ...prevState,
        fromRegistration,
        toRegistration
      }
    })
  }

  const updateStatusHandler = () => {
    dispatch(
      updatePlayerStatus({
        data: {
          userId: selectedPlayer.id,
          userStatus: !selectedPlayer.active
        },
        handleDialogClose,
        onSuccess: refetchPlayerList
      })
    )
  }

  const updateWhitelistHandler = (player) => {
    dispatch(
      updateWhitelistDetails({
        data: {
          userId: player.id,
          whitelisted: !player.whitelisted
        },
        onSuccess: refetchPlayerList
      })
    )
  }

  const updateWithdrawHandler = (player) => {
    dispatch(
      updateWithdrawDetails({
        data: {
          userId: player.id,
          isWithdraw: !player.isWithdrawEnabled
        },
        onSuccess: refetchPlayerList
      })
    )
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('id'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('userName'),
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
      label: t('firstName'),
      value: 'firstName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('lastName'),
      value: 'lastName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'active',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('whitelisted'),
      value: 'whitelisted',
      type: TABLE_CELL_TYPE.actionEnableDisableCell,
      activeKey: 'whitelisted',
      onClick: updateWhitelistHandler
    },
    {
      id: uuidv4(),
      label: t('withdrawAllowed'),
      value: 'isWithdrawEnabled',
      type: TABLE_CELL_TYPE.actionEnableDisableCell,
      activeKey: 'isWithdrawEnabled',
      onClick: updateWithdrawHandler
    },
    {
      id: uuidv4(),
      label: t('mfa'),
      value: 'twoFactorEnabled',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      type: TABLE_CELL_TYPE.actionCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const searchFilters = filterValues(filters)
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchAllPlayers({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllPlayers({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (allPlayersData) {
      setCurrentPageRows(allPlayersData.rows)
    }
  }, [allPlayersData])

  const pageChangeHandler = (_, value) => {
    const searchFilters = filterValues(filters)
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllPlayers({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const refetchPlayerList = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllPlayers({
        limit: rowsPerPage,
        offset: currentPage * rowsPerPage,
        ...getValidFilters(searchFilters)
      })
    )
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'email' || filterKey === 'userName') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const onSearchHandler = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllPlayers({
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
      fetchAllPlayers({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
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
    allPlayersData,
    openDialog,
    handleDialogClose,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    playerStatusFilterOption,
    updateStatusHandler,
    updateWhitelistHandler,
    updateWithdrawHandler,
    datePickerHandler
  }
}
