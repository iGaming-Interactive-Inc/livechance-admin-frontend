import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllCms, updateCmsStatus } from 'redux-thunk/thunk/cms'

export const useAllCmsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedCms, setSelectedCms] = useState(null)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const allCmsData = useSelector(state => state.cms.allCms)
  const loading = useSelector(state => state.loader.tableLoader)

  const editOrDisableHandler = (data, action) => {
    setSelectedCms(data)
    if (action === ACTION_TYPE.update) {
      navigate(`/cms/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active
        ? t('disableCms')
        : t('enableCms')

      const message = data.active
        ? t('doYouWantToDisableThisCms')
        : t('doYouWantToActivateThisCms')
      setOpenDialog({ show: true, message, title })
    }
  }

  const updateStatusHandler = () => {
    dispatch(updateCmsStatus({
      data: {
        cmsId: selectedCms.id,
        cmsStatus: !selectedCms.active
      },
      handleDialogClose,
      onSuccess: refetchCmsList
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
      label: t('slug'),
      value: 'slug',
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
      value: 'active',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('action'),
      activeKey: 'active',
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllCms({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllCms({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allCmsData) {
      setCurrentPageRows(allCmsData.rows)
    }
  }, [allCmsData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllCms({
        limit: rowsPerPage,
        offset: rowsPerPage * newChangedPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchCmsList = () => {
    dispatch(fetchAllCms({
      limit: rowsPerPage,
      offset: rowsPerPage * currentPage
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
    allCmsData,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  }
}
