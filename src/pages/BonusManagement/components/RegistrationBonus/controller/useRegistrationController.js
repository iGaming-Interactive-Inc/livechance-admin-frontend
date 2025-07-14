import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllRegistrationsBonus, updateRegistrationBonusStatus } from 'redux-thunk/thunk/bonus'
import { filterValues, getValidFilters } from 'utils/common-function/index'

const initialFilter = {
  id: ''
}

export const useRegistrationBonusController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { registrationBonus } = useSelector(
    (state) => state.bonus
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const [selectedBonus, setSelectedBonus] = useState(null)
  const [openDialog, setOpenDialog] = useState({ show: false })

  const editOrDisableHandler = (data, action) => {
    setSelectedBonus(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/bonus/registration/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? t('disableBonus') : t('enableBonus')

      const message = data.active
        ? t('doYouWantToDisableBonus')
        : t('doYouWantToEnableBonus')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      navigate(`/bonus/registration/${data.id}/details`, { state: data })
    }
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
      label: t('actioneeId'),
      value: 'actioneeId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('promotionTitle'),
      value: 'promotionTitle',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('daysToClear'),
      value: 'daysToClear',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('wageringMultiplier'),
      value: 'wageringMultiplier',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('registrationBonusAmount'),
      value: 'joiningBonusAmount',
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
      label: t('action'),
      value: 'action',
      type: TABLE_CELL_TYPE.actionCell,
      onClick: editOrDisableHandler
    }
  ]

  const updateStatusHandler = () => {
    dispatch(
      updateRegistrationBonusStatus({
        data: {
          registrationBonusStatus: !selectedBonus.active,
          registrationBonusId: selectedBonus.id
        },
        handleDialogClose,
        onSuccess: refetchBonusList
      })
    )
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchAllRegistrationsBonus({
        limit,
        offset: 0
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchAllRegistrationsBonus({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (registrationBonus) {
      setCurrentPageRows(registrationBonus.bonuses)
    }
  }, [registrationBonus])

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllRegistrationsBonus({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'id') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    }
  }

  const refetchBonusList = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllRegistrationsBonus({
        limit: rowsPerPage,
        offset: currentPage * rowsPerPage,
        ...getValidFilters(searchFilters)
      })
    )
  }

  const onSearchHandler = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllRegistrationsBonus({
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
      fetchAllRegistrationsBonus({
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
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    pageChangeHandler,
    registrationBonus,
    onSearchHandler,
    updateStatusHandler,
    onResetFilterHandler,
    handleFilters,
    openDialog,
    handleDialogClose,
    filters,
    navigate
  }
}
