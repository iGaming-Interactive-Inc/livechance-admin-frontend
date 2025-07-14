import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, ROUTE_PATHS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllGameBackgroundTheme, updateGameBackgroundThemeStatus } from 'redux-thunk/thunk/gameTheme'

export const useGameBackgroundThemeListController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedGameBackground, setSelectedGameBackground] = useState(null)
  const allGameBackgroundThemeData = useSelector(state => state.gameTheme.allBackgroundThemes)
  const loading = useSelector(state => state.gameTheme.allBackgroundThemeLoading)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const editOrDisableHandler = (data, action) => {
    setSelectedGameBackground(data)
    if (action === ACTION_TYPE.update) {
      navigate(`${ROUTE_PATHS.gameBackgroundTheme}/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active
        ? t('disableBackground')
        : t('enableBackground')

      const message = data.active
        ? t('doYouWantToDisableThisBackground')
        : t('doYouWantToEnableThisBackground')
      setOpenDialog({ show: true, message, title })
    }
  }

  const updateStatusHandler = () => {
    dispatch(updateGameBackgroundThemeStatus({
      data: {
        gameThemeBackgroundSettingId: selectedGameBackground.id
      },
      handleDialogClose,
      onSuccess: refetchBackgroundThemeList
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
      label: t('imageUrl'),
      value: 'backgroundImageUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('loadingBarImage'),
      value: 'loadingBarImageUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('gameLogo'),
      value: 'gameLogoUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('graph'),
      value: 'isGraphEnable',
      type: TABLE_CELL_TYPE.enableDisable
    },
    {
      id: uuidv4(),
      label: t('graphColor'),
      value: 'graphColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('blastTextColor'),
      value: 'blastColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('axisColor'),
      value: 'axisColor',
      type: TABLE_CELL_TYPE.color
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'active',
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
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllGameBackgroundTheme({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllGameBackgroundTheme({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allGameBackgroundThemeData) {
      setCurrentPageRows(allGameBackgroundThemeData.rows)
    }
  }, [allGameBackgroundThemeData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllGameBackgroundTheme({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchBackgroundThemeList = () => {
    dispatch(fetchAllGameBackgroundTheme({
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
    allGameBackgroundThemeData,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  }
}
