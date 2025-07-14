import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllAdmins, updateAdminStatus } from 'redux-thunk/thunk/admin'
import { getValidFilters, filterValues } from 'utils/common-function/index'
const initialFilter = {
  email: '',
  status: ''
}

export const useAllAdminsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedAdmin, setSelectedAdmin] = useState(null)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const allAdminsData = useSelector((state) => state.admins.allAdmins)
  const loading = useSelector((state) => state.loader.tableLoader)

  const editOrDisableHandler = (data, action) => {
    setSelectedAdmin(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/admins/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? t('disableAdmin') : t('enableAdmin')

      const message = data.active
        ? t('doYouWantToDeactivateThisAdmin')
        : t('doYouWantToActivateThisAdmin')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      navigate(`${data.id}/details`, {
        state: data
      })
    }
  }

  const updateStatusHandler = () => {
    dispatch(
      updateAdminStatus({
        data: {
          adminId: selectedAdmin.id,
          adminStatus: !selectedAdmin.active
        },
        handleDialogClose,
        onSuccess: refetchAdminList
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
      label: 'Role Name',
      value: 'role',
      key: 'name',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('lastLoginTime'),
      value: 'loginTime',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('mfa'),
      value: 'twoFactorEnabled',
      type: TABLE_CELL_TYPE.enableDisable
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'active',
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

  const adminStatusFilterOption = [
    {
      id: uuidv4(),
      label: t('all'),
      value: ''
    },
    {
      id: uuidv4(),
      label: t('active'),
      value: true
    },
    {
      id: uuidv4(),
      label: t('inactive'),
      value: false
    }
  ]

  const handleRowChange = (e) => {
    const searchFilters = filterValues(filters)
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchAllAdmins({
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllAdmins({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (allAdminsData) {
      setCurrentPageRows(allAdminsData.rows)
    }
  }, [allAdminsData])

  const pageChangeHandler = (_, value) => {
    const searchFilters = filterValues(filters)
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllAdmins({
          limit: rowsPerPage,
          offset: rowsPerPage * newChangedPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const refetchAdminList = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllAdmins({
        limit: rowsPerPage,
        offset: rowsPerPage * currentPage,
        ...getValidFilters(searchFilters)
      })
    )
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'email') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const onSearchHandler = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllAdmins({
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
      fetchAllAdmins({
        limit: rowsPerPage,
        offset: 0
      })
    )
    setCurrentPage(0)
    setFilters(searchFilters)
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
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    adminStatusFilterOption,
    pageChangeHandler,
    allAdminsData,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    dispatch
  }
}
