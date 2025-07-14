import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllDepositBonus, updateDepositBonusStatus } from 'redux-thunk/thunk/bonus'
import { filterValues, getValidFilters } from 'utils/common-function/index'

const initialFilter = {
  id: ''
}

export const useDepositBonusController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { depositBonus } = useSelector(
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
      navigate(`/bonus/deposit/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? t('disableBonus') : t('enableBonus')

      const message = data.active
        ? t('doYouWantToDisableBonus')
        : t('doYouWantToEnableBonus')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      navigate(`/bonus/deposit/${data.id}/details`, { state: data })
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
      label: t('1stDepositReturn'),
      value: 'bonusPercent',
      key: 'deposit1',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('2ndDepositReturn'),
      value: 'bonusPercent',
      key: 'deposit2',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('3rdDepositReturn'),
      value: 'bonusPercent',
      key: 'deposit3',
      type: TABLE_CELL_TYPE.object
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

  const handleStatusUpdate = () => {
    dispatch(
      updateDepositBonusStatus({
        data: {
          depositBonusStatus: !selectedBonus.active,
          depositBonusId: selectedBonus.id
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
      fetchAllDepositBonus({
        limit,
        offset: 0
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchAllDepositBonus({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (depositBonus) {
      setCurrentPageRows(depositBonus.bonuses)
    }
  }, [depositBonus])

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handlePageChange = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllDepositBonus({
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
      fetchAllDepositBonus({
        limit: rowsPerPage,
        offset: currentPage * rowsPerPage,
        ...getValidFilters(searchFilters)
      })
    )
  }

  const handleOnSearch = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllDepositBonus({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
    setCurrentPage(0)
  }

  const handleOnResetFilter = () => {
    const searchFilters = filterValues(initialFilter)
    dispatch(
      fetchAllDepositBonus({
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
    handlePageChange,
    depositBonus,
    navigate,
    handleOnSearch,
    handleOnResetFilter,
    filters,
    handleFilters,
    handleStatusUpdate,
    openDialog,
    handleDialogClose
  }
}
