import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, ROUTE_PATHS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllGameHeroTheme, updateGameHeroThemeStatus } from 'redux-thunk/thunk/gameTheme'

export const useGameHeroThemeListingController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedGameHero, setSelectedGameHero] = useState(null)
  const allGameHeroThemeData = useSelector(state => state.gameTheme.allHeroThemes)
  const loading = useSelector(state => state.gameTheme.allHeroThemeLoading)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const editOrDisableHandler = (data, action) => {
    setSelectedGameHero(data)
    if (action === ACTION_TYPE.update) {
      navigate(`${ROUTE_PATHS.gameHeroTheme}/${data.id}/edit`, { state: data })
    }
    if (action === ACTION_TYPE.delete) {
      const title = data.active
        ? t('disableHero')
        : t('enableHero')

      const message = data.active
        ? t('doYouWantToDisableThisHero')
        : t('doYouWantToEnableThisHero')
      setOpenDialog({ show: true, message, title })
    }
  }

  const updateStatusHandler = () => {
    dispatch(updateGameHeroThemeStatus({
      data: {
        gameThemeHeroSettingId: selectedGameHero.id
      },
      handleDialogClose,
      onSuccess: refetchHeroThemeList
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
      value: 'heroImageUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('loadingImageUrl'),
      value: 'heroLoadingImageUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('blastImageUrl'),
      value: 'heroBlastImageUrl',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('flyingImageUrl'),
      value: 'heroFlyingImageUrl',
      type: TABLE_CELL_TYPE.link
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
    dispatch(fetchAllGameHeroTheme({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllGameHeroTheme({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allGameHeroThemeData) {
      setCurrentPageRows(allGameHeroThemeData.rows)
    }
  }, [allGameHeroThemeData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllGameHeroTheme({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const refetchHeroThemeList = () => {
    dispatch(fetchAllGameHeroTheme({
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
    allGameHeroThemeData,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  }
}
