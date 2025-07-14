import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, BONUS_STATUS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllRewards, updateOtherBonusStatus } from 'redux-thunk/thunk/bonus'
import { filterValues, getValidFilters } from 'utils/common-function/index'

const initialFilter = {
  id: '',
  title: ''
}

export const useOtherBonusesController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { allRewards } = useSelector(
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
      navigate(`/bonus/other/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active ? t('disableBonus') : t('enableBonus')

      const message = data.active
        ? t('doYouWantToDisableBonus')
        : t('doYouWantToEnableBonus')
      setOpenDialog({ show: true, message, title })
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
      label: t('title'),
      value: 'promotionTitle',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('termsAndConditions'),
      value: 'termsAndConditions',
      type: TABLE_CELL_TYPE.description
    },
    {
      id: uuidv4(),
      label: t('description'),
      value: 'description',
      type: TABLE_CELL_TYPE.description
    },
    // {
    //   id: uuidv4(),
    //   label: t('visibleInPromotions'),
    //   value: 'visibleInPromotions',
    //   type: TABLE_CELL_TYPE.status
    // },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'active',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('daysToClear'),
      value: 'daysToClear',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('bonusAmount'),
      value: 'joiningBonusAmount',
      type: TABLE_CELL_TYPE.number
    },
    {
      id: uuidv4(),
      label: t('claimedCount'),
      value: 'claimedCount',
      type: TABLE_CELL_TYPE.number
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
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleStatusUpdate = () => {
    dispatch(
      updateOtherBonusStatus({
        data: {
          bonusStatus: !selectedBonus.active,
          bonusId: selectedBonus.id
        },
        handleDialogClose,
        onSuccess: refetchBonusList
      })
    )
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    const searchFilters = filterValues(filters)
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchAllRewards({
        bonusType: BONUS_STATUS.OTHER_BONUS,
        limit,
        offset: 0,
        ...getValidFilters(searchFilters)
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchAllRewards({
        bonusType: BONUS_STATUS.OTHER_BONUS,
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (allRewards) {
      setCurrentPageRows(allRewards?.rows)
    }
  }, [allRewards])

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handlePageChange = (_, value) => {
    const searchFilters = filterValues(filters)
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllRewards({
          bonusType: BONUS_STATUS.OTHER_BONUS,
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(searchFilters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const refetchBonusList = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllRewards({
        bonusType: BONUS_STATUS.OTHER_BONUS,
        limit: rowsPerPage,
        offset: currentPage * rowsPerPage,
        ...getValidFilters(searchFilters)
      })
    )
  }

  const handleOnSearch = () => {
    const searchFilters = filterValues(filters)
    dispatch(
      fetchAllRewards({
        bonusType: BONUS_STATUS.OTHER_BONUS,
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
      fetchAllRewards({
        bonusType: BONUS_STATUS.OTHER_BONUS,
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
    allRewards,
    handleOnSearch,
    handleStatusUpdate,
    handleOnResetFilter,
    handleFilters,
    openDialog,
    handleDialogClose,
    filters,
    navigate
  }
}
