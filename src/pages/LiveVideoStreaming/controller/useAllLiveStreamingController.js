import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addVideoToStreamDirectory, deleteLiveStream, fetchAllVideosFromVideoDirectory, updateLiveStreams } from 'redux-thunk/thunk/liveStreams'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { v4 as uuidv4 } from 'uuid'

export const useAllLiveStreamingController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [openDialogCreateNew, setOpenDialogCreateNew] = useState({ show: false })
  const [addedVideos, setAddedVideos] = useState([])
  const [meetingName, setMeetingName] = useState('')

  const [selectedLiveStream, setSelectedLiveStream] = useState(null)
  const allLiveStreams = useSelector(state => state.hosts.allLiveStreams)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const deleteOrDisableHandler = (data, action) => {
    setSelectedLiveStream(data)
    if (action === ACTION_TYPE.update) {
      const title = data.isLiveStreamActive
        ? 'Disabled Live Stream'
        : 'Enable Live Stream'

      const message = data.isLiveStreamActive
        ? t('doYouWantToDisableThisLiveStream')
        : t('doYouWantToActivateThisLiveStream')
      setOpenDialog({ show: true, message, title, isDeleteBtn: false })
    }

    if (action === ACTION_TYPE.hardDelete) {
      const title = 'Delete Live Stream'

      const message = 'Do you want to delete this Live Stream?'
      setOpenDialog({ show: true, message, title, isDeleteBtn: true })
    }
  }

  const deleteBannerHandler = () => {
    const wonderGirlId = selectedLiveStream.id
    dispatch(deleteLiveStream({
      wonderGirlId,
      onSuccess: refetchLiveStreamsList
    }))
  }

  const updateStatusHandler = () => {
    dispatch(updateLiveStreams({
      data: {
        id: selectedLiveStream.id,
        status: !selectedLiveStream.isLiveStreamActive
      },
      handleDialogClose,
      onSuccess: refetchLiveStreamsList
    }))
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('hostId'),
      value: 'hostId',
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
      label: t('streamVideo'),
      value: 'defaultStreamUrl',
      type: TABLE_CELL_TYPE.video
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'isLiveStreamActive',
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
      activeKey: 'isLiveStreamActive',
      type: TABLE_CELL_TYPE.stopPlayAndDeleteButton,
      onClick: deleteOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllVideosFromVideoDirectory({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllVideosFromVideoDirectory({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allLiveStreams) {
      setCurrentPageRows(allLiveStreams.rows)
    }
  }, [allLiveStreams])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllVideosFromVideoDirectory({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchLiveStreamsList = () => {
    setOpenDialog(false)
    dispatch(fetchAllVideosFromVideoDirectory({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleOpenDialogForCreateNew = () => {
    setOpenDialogCreateNew({ show: true })
  }

  const handleCloseDailogForCreateNew = () => {
    setAddedVideos([])
    setMeetingName('')
    setOpenDialogCreateNew({ show: false })
  }

  const handleCreateNewLiveStream = () => {
    if (addedVideos.length === 1 && meetingName.trim()) {
      const data = new FormData()
      data.append('videoFile', addedVideos[0])
      data.append('meetingName', meetingName)

      dispatch(addVideoToStreamDirectory({
        data,
        onSuccess: () => {
          handleCloseDailogForCreateNew()
          refetchLiveStreamsList()
        }
      }))
    } else {
      if (!meetingName.trim()) {
        alert('Please enter a valid meeting name.')
      }
      if (addedVideos.length !== 1) {
        alert('Please select exactly one video.')
      }
    }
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
    allLiveStreams,
    openDialog,
    openDialogCreateNew,
    setOpenDialogCreateNew,
    handleDialogClose,
    updateStatusHandler,
    deleteBannerHandler,
    handleCreateNewLiveStream,
    handleOpenDialogForCreateNew,
    handleCloseDailogForCreateNew,
    addedVideos,
    setAddedVideos,
    setMeetingName,
    meetingName
  }
}
