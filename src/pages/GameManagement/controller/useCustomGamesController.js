import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters } from 'utils/common-function/index'
import { fetchAllGames } from 'redux-thunk/thunk/gameSetting'

const initialFilter = {
  name: ''
}

export const useCustomGamesController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  // const [selectedPlayer, setSelectedPlayer] = useState(null);
  const allGamesData = useSelector((state) => state.gameSetting.allGames)
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)

  // const editOrDisableHandler = (data, action) => {
  // setSelectedPlayer(data);
  // if (action === ACTION_TYPE.update) {
  //   navigate(`/roles/${data.id}/edit`, { state: data });
  // }
  // if (action === ACTION_TYPE.delete) {
  //   const title = data.active ? t("disablePlayer") : t("enablePlayer");
  //   const message = data.active
  //     ? t("doYouWantToDeactivateThisPlayer")
  //     : t("doYouWantToActivateThisPlayer");
  //   setOpenDialog({ show: true, message, title });
  // }
  // if (action === ACTION_TYPE.view) {
  //   // navigate(`/users/${data.id}/details`, { state: data });
  // }
  // }

  const updateStatusHandler = () => {
    // dispatch(updatePlayerStatus({
    //   data: {
    //     userId: selectedPlayer.id,
    //     userStatus: !selectedPlayer.active
    //   },
    //   handleDialogClose,
    //   onSuccess: refetchPlayerList
    // }))
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('gameId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('gameName'),
      value: 'name',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('Status'),
      value: 'status',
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
      label: t('updatedAt'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    }
    // {
    //   id: uuidv4(),
    //   label: t("action"),
    //   value: "action",
    //   type: TABLE_CELL_TYPE.actionCell,
    //   onClick: editOrDisableHandler,
    // },
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchAllGames({
        limit,
        offset: 0,
        ...getValidFilters(filters)
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchAllGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filters)
      })
    )
  }, [])

  useEffect(() => {
    if (allGamesData) {
      setCurrentPageRows(allGamesData.rows)
    }
  }, [allGamesData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchAllGames({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filters)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  // const refetchPlayerList = () => {
  //   dispatch(
  //     fetchAllGames({
  //       limit: rowsPerPage,
  //       offset: currentPage * rowsPerPage,
  //       ...getValidFilters(filters)
  //     })
  //   )
  // }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'name') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const onSearchHandler = () => {
    dispatch(
      fetchAllGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filters)
      })
    )
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(
      fetchAllGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(initialFilter)
      })
    )
    setCurrentPage(0)
    setFilters(initialFilter)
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
    allGamesData,
    openDialog,
    handleDialogClose,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    updateStatusHandler
  }
}
