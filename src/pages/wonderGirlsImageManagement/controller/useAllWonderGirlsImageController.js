import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllWonderGirls, updateWonderGirls, deleteWonderGirl, createWonderGirl } from 'redux-thunk/thunk/wonderGirls'

export const useAllWonderGirlsImageController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [openDialogCreateNew, setOpenDialogCreateNew] = useState({ show: false })
  const [addedImages, setAddedImages] = useState([])

  const [selectedWonderGirl, setSelectedWonderGirls] = useState(null)
  const allWonderGirls = useSelector(state => state.wonderGirlImage.allWonderGirls)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const deleteOrDisableHandler = (data, action) => {
    setSelectedWonderGirls(data)
    // if (action === ACTION_TYPE.update) {
    //   navigate(`/wonderGirlsImages/${data.id}/edit`, { state: data })
    // }
    if (action === ACTION_TYPE.delete) {
      const title = data.enabled
        ? 'Disabled Wonder Girl Image'
        : 'Enable Wonder Girl Image'

      const message = data.enabled
        ? t('doYouWantToDisableThisWonderGirl')
        : t('doYouWantToActivateThisWonderGirl')
      setOpenDialog({ show: true, message, title, isDeleteBtn: false })
    }

    if (action === ACTION_TYPE.hardDelete) {
      const title = 'Delete Wonder girl'

      const message = 'Do you want to delete this Wonder girl?'
      setOpenDialog({ show: true, message, title, isDeleteBtn: true })
    }
  }

  const deleteBannerHandler = () => {
    const wonderGirlId = selectedWonderGirl.id
    dispatch(deleteWonderGirl({
      wonderGirlId,
      onSuccess: refetchWonderGirlsList
    }))
  }

  const updateStatusHandler = () => {
    // const data = new FormData()
    // data.append('id', selectedWonderGirl.id)
    // data.append('enabled', !selectedWonderGirl.enabled)
    const data = {
      id: selectedWonderGirl.id,
      enabled: !selectedWonderGirl.enabled
    }
    dispatch(updateWonderGirls({
      data,
      onSuccess: refetchWonderGirlsList
    }))
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('id'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    // {
    //   id: uuidv4(),
    //   label: t('name'),
    //   value: 'name',
    //   type: TABLE_CELL_TYPE.text
    // },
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
      type: TABLE_CELL_TYPE.deleteAndEnableDisableButton,
      onClick: deleteOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllWonderGirls({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllWonderGirls({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allWonderGirls) {
      setCurrentPageRows(allWonderGirls.rows)
    }
  }, [allWonderGirls])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllWonderGirls({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchWonderGirlsList = () => {
    setOpenDialog(false)
    dispatch(fetchAllWonderGirls({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleOpenDailogForCreateNew = () => {
    setOpenDialogCreateNew({ show: true })
  }

  const handleCloseDailogForCreateNew = () => {
    setAddedImages([])
    setOpenDialogCreateNew({ show: false })
  }

  const handleCreateNewWonderGirl = () => {
    if (addedImages.length) {
      const data = new FormData()
      addedImages?.length <= 5 && addedImages.forEach(imageData => {
        data.append('imageFile', imageData)
      })

      dispatch(createWonderGirl({
        data,
        onSuccess: () => {
          handleCloseDailogForCreateNew()
          refetchWonderGirlsList()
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
    allWonderGirls,
    openDialog,
    openDialogCreateNew,
    setOpenDialogCreateNew,
    handleDialogClose,
    updateStatusHandler,
    deleteBannerHandler,
    handleCreateNewWonderGirl,
    handleOpenDailogForCreateNew,
    handleCloseDailogForCreateNew,
    addedImages,
    setAddedImages
  }
}
