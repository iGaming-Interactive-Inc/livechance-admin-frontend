import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchCasinoCatagories, updateCasinoGameCategoryAsset, updateCategorySortOrder, updateCategoryStatus } from 'redux-thunk/thunk/gameSetting'
import useSortOrder from 'hooks/useSortOrder'

const initialFilter = {
  status: '',
  gameCategory: ''
}

export const useCategoryController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allCatagories = useSelector(
    (state) => state.gameSetting.casinoCategories
  )
  const buttonLoading = useSelector(state => state.loader.submitButtonLoader)
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [open, setOpen] = useState(false)
  const [newAsset, setNewAsset] = useState(null)
  const [fileError, setFileError] = useState(null)

  const handleRowsOrderChange = (rows) => {
    setCurrentPageRows(rows)
  }

  const handleApplyChanges = (updatedOrder) => {
    dispatch(updateCategorySortOrder({ data: updatedOrder }))
  }

  const {
    onDragEnd,
    handleSave, isOrderChanged
  } = useSortOrder({ currentPageRows, handleRowsOrderChange, handleApplyChanges })

  const enableDisableHandler = (data, action) => {
    setSelectedCategory(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/categories/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.status ? t('disableCategory') : t('enableCategory')

      const message = data.status
        ? t('doYouWantToDeactivateThisCategory')
        : t('doYouWantToActivateThisCategory')
      setOpenDialog({ show: true, message, title })
    }
    if (action === ACTION_TYPE.view) {
      navigate(`/categories/${data.id}/details`, { state: data })
    }
  }

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleUploadImage = (data, action) => {
    console.log('ab12')

    setSelectedCategory(data)
    handleClickOpen()
  }

  const statusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('active'), value: true },
    { id: uuidv4(), label: t('inactive'), value: false }
  ]

  const tableColumns = [
    {
      id: uuidv4(),
      label: 'ID',
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Game Category',
      value: 'gameCategory',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Type',
      value: 'type',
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
      label: t('updatedAt'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: 'Image',
      value: 'image',
      type: TABLE_CELL_TYPE.image
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('isVisible'),
      value: 'isVisible',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('Upload Img'),
      activeKey: 'status',
      type: TABLE_CELL_TYPE.uploadIconButton,
      onClick: handleUploadImage
    },
    {
      id: uuidv4(),
      label: t('action'),
      activeKey: 'status',
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: enableDisableHandler
    }
  ]

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleStatusUpdate = () => {
    dispatch(
      updateCategoryStatus({
        data: {
          categoryId: selectedCategory.id,
          status: !selectedCategory.status
        },
        handleDialogClose,
        onSuccess: refetchList
      })
    )
  }

  const refetchList = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoCatagories({
        // limit: rowsPerPage,
        // offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoCatagories({
        // limit,
        // offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const fileValidation = () => {
    const fileInput = document.getElementById('asset-upload-file')
    const filePath = fileInput.value
    const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.gif|\.webp)$/i
    setNewAsset(fileInput.files[0])
    setFileError(null)

    if (!allowedExtensions.exec(filePath)) {
      setFileError(t('Only Image file format allowed.'))
    }
  }

  const uploadNewAsset = () => {
    const data = new FormData()
    data.append('imageFile', newAsset)
    data.append('categoryId', selectedCategory.id)
    dispatch(updateCasinoGameCategoryAsset({
      data,
      onSuccess: () => {
        setNewAsset(null)
        handleClose()
        dispatch(handleOnResetFilter())
      }
    }))
  }

  const handlePageChange = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        fetchCasinoCatagories({
          // limit: rowsPerPage,
          // offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'gameCategory') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const handleOnSearch = () => {
    console.log('abcd')

    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoCatagories({
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
  }

  const handleOnResetFilter = () => {
    console.log('abcd123')
    const filteredSearchValues = filterValues(initialFilter)
    dispatch(
      fetchCasinoCatagories({
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoCatagories({
        // limit: rowsPerPage,
        // offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (allCatagories) {
      setCurrentPageRows(allCatagories.rows)
    }
  }, [allCatagories])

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
    handlePageChange,
    allCatagories,
    filters,
    setFilters,
    handleFilters,
    handleOnSearch,
    handleOnResetFilter,
    handleDialogClose,
    openDialog,
    handleStatusUpdate,
    statusFilterOption,
    open,
    fileError,
    fileValidation,
    uploadNewAsset,
    newAsset,
    handleClose,
    buttonLoading,
    onDragEnd,
    handleSave,
    isOrderChanged
  }
}
