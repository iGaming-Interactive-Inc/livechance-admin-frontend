import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllThemes, resetDefaultTheme, updateThemeStatus } from 'redux-thunk/thunk/themes'
import { openWarningToaster } from 'utils/common-services/toaster.services'

export const useAllThemesController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedTheme, setSelectedTheme] = useState(null)
  const allThemesData = useSelector(state => state.themes.allThemes)
  const loading = useSelector(state => state.loader.tableLoader)

  const [resetLoading, setResetLoading] = useState(false)
  const [openResetDialog, setOpenResetDialog] = useState(false)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const editOrDisableHandler = (data, action) => {
    if (action === ACTION_TYPE.update) {
      if (data.primary) {
        openWarningToaster(dispatch, 'Default theme edit not allowed.')
      } else {
        navigate(`/theme-settings/${data.id}/edit`, { state: data })
      }
    }
    if (action === ACTION_TYPE.delete) {
      setSelectedTheme(data)
      const title = data.enabled
        ? t('Disable Theme')
        : t('Enable Theme')

      const message = data.enabled
        ? t('Do you want to disable this theme ?')
        : t('Do you want to enable this theme ?')
      setOpenDialog({ show: true, message, title })
    }
  }

  const updateStatusHandler = () => {
    dispatch(updateThemeStatus({
      data: {
        themeId: selectedTheme.id,
        status: !selectedTheme.enabled
      },
      handleDialogClose,
      onSuccess: refetchSponsorList
    }))
  }

  const resetToDefaultSettingHandler = () => {
    setOpenResetDialog(false)
    setResetLoading(true)

    dispatch(resetDefaultTheme({
      onFinish: () => {
        setResetLoading(false)
        dispatch(fetchAllThemes({
          limit: rowsPerPage,
          offset: currentPage * rowsPerPage
        }))
      }
    }))
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('themeName'),
      value: 'themeName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('backgroundColor'),
      value: 'backgroundColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('borderColor'),
      value: 'borderColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('headerFontColor'),
      value: 'headerFontColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('contentFontColor'),
      value: 'contentFontColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      activeKey: 'status',
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllThemes({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllThemes({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allThemesData) {
      setCurrentPageRows(allThemesData.rows)
    }
  }, [allThemesData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllThemes({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchSponsorList = () => {
    dispatch(fetchAllThemes({
      limit: rowsPerPage,
      offset: currentPage * rowsPerPage
    }))
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const onSearchHandler = () => {
    dispatch(fetchAllThemes({
      limit: rowsPerPage,
      offset: 0
    }))
    setCurrentPage(0)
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
    onSearchHandler,
    pageChangeHandler,
    allThemesData,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    resetToDefaultSettingHandler,
    openResetDialog,
    setOpenResetDialog,
    resetLoading
  }
}
