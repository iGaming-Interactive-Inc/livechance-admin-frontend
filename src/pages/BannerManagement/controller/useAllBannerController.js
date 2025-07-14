import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { deleteBanner, fetchAllBanners, updateBanner } from 'redux-thunk/thunk/banner'

export const useAllBannersController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedBanner, setSelectedBanner] = useState(null)
  const allBannersData = useSelector(state => state.banners.allBanners)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const deleteEditOrDisableHandler = (data, action) => {
    setSelectedBanner(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/banners/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.enabled
        ? t('disableBanner')
        : t('enableBanner')

      const message = data.enabled
        ? t('doYouWantToDisableThisBanner')
        : t('doYouWantToActivateThisBanner')
      setOpenDialog({ show: true, message, title, isDeleteBtn: false })
    }
    if (action === ACTION_TYPE.hardDelete) {
      const title = 'Delete Banner'

      const message = 'Do you want to delete this Banner?'
      setOpenDialog({ show: true, message, title, isDeleteBtn: true })
    }
  }

  const deleteBannerHandler = () => {
    const bannerId = selectedBanner.id
    dispatch(deleteBanner({
      bannerId,
      onSuccess: refetchBannerList
    }))
  }

  const updateStatusHandler = () => {
    const data = new FormData()
    data.append('id', selectedBanner.id)
    data.append('enabled', !selectedBanner.enabled)
    dispatch(updateBanner({
      data,
      onSuccess: refetchBannerList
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
      label: 'Mobile Image url',
      value: 'mobileImageUrl',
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
    // {
    //   id: uuidv4(),
    //   label: t('action'),
    //   value: 'action',
    //   activeKey: 'enabled',
    //   type: TABLE_CELL_TYPE.editAndDisableCell,
    //   onClick: editOrDisableHandler
    // },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      activeKey: 'enabled',
      type: TABLE_CELL_TYPE.deleteEditAndEnableDisableButton,
      onClick: deleteEditOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllBanners({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllBanners({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allBannersData) {
      setCurrentPageRows(allBannersData.rows)
    }
  }, [allBannersData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllBanners({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchBannerList = () => {
    setOpenDialog(false)
    dispatch(fetchAllBanners({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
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
    allBannersData,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    deleteBannerHandler
  }
}
