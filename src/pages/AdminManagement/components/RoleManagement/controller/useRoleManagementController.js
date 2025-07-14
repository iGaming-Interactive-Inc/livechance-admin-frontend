import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ACTION_TYPE,
  DISABLE_ACTION_CELL,
  TABLE_CELL_TYPE,
  ROUTE_PATHS
} from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchAllRoles } from 'redux-thunk/thunk/admin'
const initialFilter = {
  role: ''
}

export const useRoleManagementController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const allRolesData = useSelector((state) => state.admins.allRoles)
  const loading = useSelector((state) => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  const editOrDisableHandler = (data, action) => {
    setSelectedPlayer(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/roles/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? t('disablePlayer') : t('enablePlayer')

      const message = data.active
        ? t('doYouWantToDeactivateThisPlayer')
        : t('doYouWantToActivateThisPlayer')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      // navigate(`/users/${data.id}/details`, { state: data });
      navigate(`${ROUTE_PATHS.roles}/${data.id}/details`, { state: data })
    }
  }

  const updateStatusHandler = () => {
    // dispatch(updatePlayerStatus({
    //   data: {
    //     userId: selectedPlayer.id,
    //     userStatus: !selectedPlayer.active
    //   },
    //   handleDialogClose,
    //   onSuccess: refetchPlayerList
    // }))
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
      label: t('roleName'),
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('roleType'),
      value: 'roleType',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('updatedAt'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      type: TABLE_CELL_TYPE.actionCell,
      disable: [DISABLE_ACTION_CELL.check],
      onClick: editOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const searchFilters = filterValues(filters)
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchAllRoles({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllRoles({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }, [])

  useEffect(() => {
    if (allRolesData) {
      setCurrentPageRows(allRolesData.rows)
    }
  }, [allRolesData])

  const pageChangeHandler = (_, value) => {
    const searchFilters = filterValues(filters)
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllRoles({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  // const refetchPlayerList = () => {
  //   const searchFilters = filterValues(filters)
  //   dispatch(
  //     fetchAllRoles({
  //       limit: rowsPerPage,
  //       offset: currentPage * rowsPerPage,
  //       ...getValidFilters(searchFilters)
  //     })
  //   )
  // }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'role') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const onSearchHandler = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllRoles({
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
      fetchAllRoles({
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
    allRolesData,
    openDialog,
    handleDialogClose,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    updateStatusHandler,
    selectedPlayer
  }
}
