import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllGameImages, updateGameImages } from 'redux-thunk/thunk/gameImage'
import { capitalize } from 'utils/common-function/index'

export const useAllGameImageController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedBanner, setSelectedBanner] = useState(null)
  const { allGameImage } = useSelector(state => state.gameImages)
  const loading = useSelector(state => state.loader.tableLoader)
  const [openDialogToEditHero, setOpenDialogToEditHero] = useState({ show: false })
  const [addedImages, setAddedImages] = useState([])

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const editOrDisableHandler = (data, action) => {
    setSelectedBanner(data)

    if (action === ACTION_TYPE.update) {
      const title = `Add New ${capitalize(data?.name || '')} Hero Image`
      setOpenDialogToEditHero({ show: true, title })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.enabled
        ? 'Disabled Game Image'
        : 'Enable Game Image'

      const message = data.enabled
        ? t('doYouWantToDisableThisGameImage')
        : t('doYouWantToActivateThisGameImage')
      setOpenDialog({ show: true, message, title })
    }
  }

  const updateStatusHandler = () => {
    const data = new FormData()
    data.append('id', selectedBanner.id)
    data.append('enabled', !selectedBanner.enabled)
    dispatch(updateGameImages({
      data,
      onSuccess: refetchGameImageList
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
      label: 'Section',
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('imageUrl'),
      value: 'imageUrl',
      type: TABLE_CELL_TYPE.image
    },
    // {
    //   id: uuidv4(),
    //   label: t('redirectUrl'),
    //   value: 'redirectUrl',
    //   type: TABLE_CELL_TYPE.link
    // },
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
    dispatch(fetchAllGameImages({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllGameImages({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allGameImage) {
      setCurrentPageRows(allGameImage.rows)
    }
  }, [allGameImage])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllGameImages({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchGameImageList = () => {
    setOpenDialog(false)
    dispatch(fetchAllGameImages({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleOpenDailogToEditHeroImage = () => {
    setOpenDialogToEditHero({ show: true })
  }

  const handleCloseDailogToEditHeroImage = () => {
    setAddedImages([])
    setOpenDialogToEditHero({ show: false })
  }

  const handleEditHeroImage = () => {
    if (addedImages.length) {
      const data = new FormData()
      data.append('id', selectedBanner.id)
      data.append('file', addedImages[0])
      // data.append('name', addedImages[0].name.split('.')[0])
      data.append('enabled', true)

      dispatch(updateGameImages({
        data,
        onSuccess: () => {
          handleCloseDailogToEditHeroImage()
          refetchGameImageList()
        }
      }))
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
    allGameImage,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    handleCloseDailogToEditHeroImage,
    handleOpenDailogToEditHeroImage,
    openDialogToEditHero,
    addedImages,
    setAddedImages,
    handleEditHeroImage
  }
}
