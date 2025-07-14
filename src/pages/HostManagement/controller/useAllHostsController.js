import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
// import { updatePlayerStatus } from 'redux-thunk/thunk/players'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchAllHosts, updateHostStatus, depositAmountForHost } from 'redux-thunk/thunk/hosts'

const initialFilter = {
  email: '',
  userName: '',
  active: ''
}

export const useAllHostsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [openDialogForDeposit, setOpenDialogForDeposit] = useState({ show: false, type: null })
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const { allHosts } = useSelector((state) => state.hosts)
  const loading = useSelector((state) => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const [depositAmount, setDepositAmount] = useState(null)
  const [depositHostId, setDepositHostId] = useState('')

  const playerStatusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('active'), value: true },
    { id: uuidv4(), label: t('inactive'), value: false }
  ]

  const editOrDisableHandler = (data, action) => {
    setSelectedPlayer(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/host/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? 'Disable Host' : 'Enable Host'

      const message = data.active
        ? 'Do you want to deactivate this host?'
        : 'Do you want to activate this host?'
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      navigate(`/host/${data.id}/details`, { state: data })
    }
    if (action === ACTION_TYPE.deposit) {
      setDepositHostId(data.id)
      setOpenDialogForDeposit({ show: true, type: ACTION_TYPE.deposit })
    }
  }

  const updateStatusHandler = () => {
    dispatch(
      updateHostStatus({
        data: {
          id: selectedPlayer.id,
          active: !selectedPlayer.active
        },
        handleDialogClose,
        onSuccess: refetchHostList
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
      label: 'Email Verified',
      value: 'emailVerified',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      showDeposit: true,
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
      fetchAllHosts({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllHosts({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (allHosts) {
      setCurrentPageRows(allHosts.result)
    }
  }, [allHosts])

  const pageChangeHandler = (_, value) => {
    const searchFilters = filterValues(filters)
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllHosts({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const refetchHostList = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllHosts({
        limit: rowsPerPage,
        offset: currentPage * rowsPerPage,
        ...getValidFilters(searchFilters)
      })
    )
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
    setOpenDialogForDeposit(false)
    setDepositAmount(null)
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
      fetchAllHosts({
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
      fetchAllHosts({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  const handleDepositAmountChange = (value) => {
    const numericValue = parseFloat(value) || 0
    setDepositAmount(numericValue)
  }

  const handleAddDeposit = () => {
    dispatch(
      depositAmountForHost({
        data: {
          hostId: depositHostId,
          amount: depositAmount
        },
        handleDialogClose,
        onSuccess: refetchHostList
      })
    )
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
    allHosts,
    openDialog,
    handleDialogClose,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    playerStatusFilterOption,
    updateStatusHandler,
    handleAddDeposit,
    depositAmount,
    setDepositAmount,
    openDialogForDeposit,
    handleDepositAmountChange
  }
}
