import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllSponsors, updateSponsorStatus } from 'redux-thunk/thunk/sponsor'
import { getValidFilters, filterValues } from 'utils/common-function/index'

const initialFilter = {
  search: '',
  status: ''
}

export const useAllSponsorsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedSponsor, setSelectedSponsor] = useState(null)
  const [filters, setFilters] = useState(initialFilter)
  const allSponsorsData = useSelector(state => state.sponsors.allSponsors)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const sponsorStatusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('active'), value: true },
    { id: uuidv4(), label: t('inactive'), value: false }
  ]

  const editOrDisableHandler = (data, action) => {
    setSelectedSponsor(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/sponsors/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.enabled
        ? t('disableSponsor')
        : t('enableSponsor')

      const message = data.enabled
        ? t('doYouWantToDisableThisSponsor')
        : t('doYouWantToEnableThisSponsor')
      setOpenDialog({ show: true, message, title })
    }
  }

  const updateStatusHandler = () => {
    dispatch(updateSponsorStatus({
      data: {
        sponsorId: selectedSponsor.id,
        status: !selectedSponsor.enabled
      },
      handleDialogClose,
      onSuccess: refetchSponsorList
    }))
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
      label: t('name'),
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('imageUrl'),
      value: 'imageUrl',
      type: TABLE_CELL_TYPE.image
    },
    {
      id: uuidv4(),
      label: t('redirectUrl'),
      value: 'redirectUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'enabled',
      type: TABLE_CELL_TYPE.status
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
      activeKey: 'enabled',
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllSponsors({
      limit,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
  }

  useEffect(() => {
    dispatch(fetchAllSponsors({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allSponsorsData) {
      setCurrentPageRows(allSponsorsData.rows)
    }
  }, [allSponsorsData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllSponsors({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(filterValues(filters))
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchSponsorList = () => {
    dispatch(fetchAllSponsors({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage,
      ...getValidFilters(filterValues(filters))
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onSearchHandler = () => {
    dispatch(fetchAllSponsors({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchAllSponsors({
      limit: rowsPerPage,
      offset: 0
    }))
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
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    sponsorStatusFilterOption,
    pageChangeHandler,
    allSponsorsData,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  }
}
