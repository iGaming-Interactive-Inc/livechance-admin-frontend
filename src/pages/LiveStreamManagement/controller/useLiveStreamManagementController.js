import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchActiveLiveStreams, endActiveLiveStream } from 'redux-thunk/thunk/liveStreams'
import { openErrorToaster, openSuccessToaster } from 'utils/common-services/toaster.services'

export const useLiveStreamManagementController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const activeLiveStreams = useSelector((state) => state.hosts.activeLiveStreams)
  const loading = useSelector((state) => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedStream, setSelectedStream] = useState(null)
  const [filters, setFilters] = useState({ status: 'all' })

  const statusFilterOption = [
    { id: uuidv4(), label: t('all'), value: 'all' },
    { id: uuidv4(), label: t('active'), value: 'active' },
    { id: uuidv4(), label: t('inactive'), value: 'inactive' }
  ]

  const tableColumns = [
    {
      id: uuidv4(),
      label: 'User ID',
      value: 'userId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Meeting ID',
      value: 'meetingId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Status',
      value: 'isLiveStreamActive',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: 'Created At',
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: 'Stream Ended By',
      value: 'moreDetails.streamEndedBy',
      type: TABLE_CELL_TYPE.nestedValue
    },
    {
      id: uuidv4(),
      label: 'Actions',
      value: 'action',
      type: TABLE_CELL_TYPE.button,
      buttonText: (row) => (row?.isLiveStreamActive ? 'End Stream' : 'Ended'),
      buttonId: 'end-stream',
      disabled: (row) => !row?.isLiveStreamActive,
      onClick: (row) => {
        if (!row?.isLiveStreamActive) return
        setSelectedStream(row)
        setOpenDialog({
          show: true,
          title: 'End Stream',
          message: 'Do you want to end this live stream?'
        })
      }
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    const searchFilters = filterValues(filters)
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchActiveLiveStreams({
      limit,
      offset: 0,
      ...getValidFilters(searchFilters)
    }))
  }

  useEffect(() => {
    dispatch(fetchActiveLiveStreams({
      limit: rowsPerPage,
      offset: 0,
      status: filters.status
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (activeLiveStreams) {
      setCurrentPageRows(activeLiveStreams.rows)
    }
  }, [activeLiveStreams])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    const searchFilters = filterValues(filters)
    if (currentPage !== newChangedPage) {
      dispatch(fetchActiveLiveStreams({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(searchFilters)
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchLiveStreamsList = () => {
    const searchFilters = filterValues(filters)
    dispatch(fetchActiveLiveStreams({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage,
      ...getValidFilters(searchFilters)
    }))
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
  }

  const onResetFilterHandler = () => {
    setFilters({ status: 'all' })
    dispatch(fetchActiveLiveStreams({
      limit: rowsPerPage,
      offset: 0,
      status: 'all'
    }))
  }

  const onSearchHandler = () => {
    const searchFilters = filterValues(filters)
    dispatch(fetchActiveLiveStreams({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(searchFilters)
    }))
  }

  const handleDialogClose = () => {
    setOpenDialog({ show: false })
  }

  const endStreamHandler = () => {
    if (!selectedStream) return
    dispatch(endActiveLiveStream({
      data: {
        userId: selectedStream.userId,
        meetingId: selectedStream.meetingId
      },
      onSuccess: () => {
        openSuccessToaster(dispatch, 'Live stream ended successfully')
        handleDialogClose()
        refetchLiveStreamsList()
      }
    })).unwrap?.().catch(() => {
      openErrorToaster(dispatch, 'Unable to end live stream')
    })
  }

  return {
    t,
    loading,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    filters,
    handleFilters,
    onResetFilterHandler,
    onSearchHandler,
    statusFilterOption,
    activeLiveStreams,
    openDialog,
    handleDialogClose,
    endStreamHandler
  }
}
