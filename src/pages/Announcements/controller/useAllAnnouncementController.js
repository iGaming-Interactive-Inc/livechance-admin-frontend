import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchAllAnnouncements, updateAnnouncement } from 'redux-thunk/thunk/announcement'

const initialFilter = {
  search: '',
  status: ''
}

export const useAllAnnouncementsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const allAnnouncementsData = useSelector(state => state.announcement?.allAnnouncements?.announcementDetails)
  const loading = useSelector(state => state.loader.tableLoader)

  const [openDialog, setOpenDialog] = useState({ show: false })
  const [openPinnedDialog, setOpenPinnedDialog] = useState({ show: false })
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null)
  const [filters, setFilters] = useState(initialFilter)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const announcementStatusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('active'), value: true },
    { id: uuidv4(), label: t('inactive'), value: false }
  ]

  const editOrDisableHandler = (data, action) => {
    setSelectedAnnouncement(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/announcements/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.status
        ? t('disableAnnouncement')
        : t('enableAnnouncement')

      const message = data.status
        ? t('doYouWantToDisableThisAnnouncement')
        : t('doYouWantToEnableThisAnnouncement')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.pin) {
      const title = data.isPinned
        ? t('disablePinAnnouncement')
        : t('enablePinAnnouncement')

      const message = data.isPinned
        ? t('doYouWantToUnPinThisAnnouncement')
        : t('doYouWantToPinThisAnnouncement')
      setOpenPinnedDialog({ show: true, message, title })
    }
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('announcementId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('title'),
      value: 'title',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('pinned'),
      value: 'isPinned',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('description'),
      value: 'description',
      type: TABLE_CELL_TYPE.description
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
      activeKey: 'status',
      type: TABLE_CELL_TYPE.editDisableAndPinCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handlePinnedDialogClose = (value) => {
    setOpenPinnedDialog(false)
  }

  const updateAnnouncementStatusHandler = () => {
    dispatch(updateAnnouncement({
      data: {
        id: selectedAnnouncement.id,
        status: !selectedAnnouncement.status
      },
      handleDialogClose,
      onSuccess: refetchAnnouncementList
    }))
  }

  const updatePinnedAnnouncementHandler = () => {
    dispatch(updateAnnouncement({
      data: {
        id: selectedAnnouncement.id,
        isPinned: !selectedAnnouncement.isPinned
      },
      handlePinnedDialogClose,
      onSuccess: refetchAnnouncementList
    }))
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllAnnouncements({
      limit,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
  }

  useEffect(() => {
    dispatch(fetchAllAnnouncements({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allAnnouncementsData?.rows) {
      setCurrentPageRows(allAnnouncementsData?.rows)
    }
  }, [allAnnouncementsData])

  const handlePageChange = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllAnnouncements({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(filterValues(filters))
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchAnnouncementList = () => {
    dispatch(fetchAllAnnouncements({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage,
      ...getValidFilters(filterValues(filters))
    }))
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const handleOnSearch = () => {
    const searchFilters = filterValues(filters)
    dispatch(fetchAllAnnouncements({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(searchFilters))
    }))
    setCurrentPage(0)
  }

  const handleOnResetFilter = () => {
    dispatch(fetchAllAnnouncements({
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
    handleOnSearch,
    handleOnResetFilter,
    announcementStatusFilterOption,
    handlePageChange,
    allAnnouncementsData,
    openDialog,
    openPinnedDialog,
    handleDialogClose,
    updateAnnouncementStatusHandler,
    updatePinnedAnnouncementHandler,
    handlePinnedDialogClose
  }
}
