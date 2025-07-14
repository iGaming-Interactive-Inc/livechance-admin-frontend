// import { useEffect, useState } from 'react'
// import { useTranslation } from 'react-i18next'
// import { v4 as uuidv4 } from 'uuid'
// import { useNavigate } from 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux'
// import { fetchAllPlayers, updatePlayerStatus } from 'redux-thunk/thunk/players'
// import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
// import { getValidFilters } from 'utils/common-function/index'

// const initialFilter = {
//   ip: '',
//   operator: '',
//   operatorType: 'all'
// }

// export const useOperationLogController = () => {
//   const { t } = useTranslation()
//   const navigate = useNavigate()
//   const dispatch = useDispatch()
//   const [openDialog, setOpenDialog] = useState({ show: false })
//   const [selectedPlayer, setSelectedPlayer] = useState(null)
//   const allPlayersData = useSelector(state => state.players.allPlayers)
//   const loading = useSelector(state => state.loader.tableLoader)

//   const [currentPageRows, setCurrentPageRows] = useState([])
//   const [currentPage, setCurrentPage] = useState(0)
//   const [rowsPerPage, setRowsPerPage] = useState(10)
//   const [filters, setFilters] = useState(initialFilter)

//   const operationTypeFilterOption = [
//     {
//       id: uuidv4(),
//       label: t('all'),
//       value: 'all'
//     },
//     {
//       id: uuidv4(),
//       label: 'Update',
//       value: 'update'
//     },
//     {
//       id: uuidv4(),
//       label: 'Delete',
//       value: 'delete'
//     }
//   ]

//   const editOrDisableHandler = (data, action) => {
//     setSelectedPlayer(data)
//     if (action === ACTION_TYPE.update) {
//       navigate(`/users/${data.id}/edit`, { state: data })
//     }
//     if (action === ACTION_TYPE.delete) {
//       const title = data.active
//         ? t('disablePlayer')
//         : t('enablePlayer')

//       const message = data.active
//         ? t('doYouWantToDeactivateThisPlayer')
//         : t('doYouWantToActivateThisPlayer')
//       setOpenDialog({ show: true, message, title })
//     }
//     if (action === ACTION_TYPE.view) {
//       navigate(`/users/${data.id}/details`, { state: data })
//     }
//   }

//   const updateStatusHandler = () => {
//     // dispatch(updatePlayerStatus({
//     //   data: {
//     //     userId: selectedPlayer.id,
//     //     userStatus: !selectedPlayer.active
//     //   },
//     //   handleDialogClose,
//     //   onSuccess: refetchPlayerList
//     // }))
//   }

//   const tableColumns = [
//     {
//       id: uuidv4(),
//       label: 'ID',
//       value: 'id',
//       type: TABLE_CELL_TYPE.text
//     },
//     {
//       id: uuidv4(),
//       label: 'Operator',
//       value: 'operator',
//       type: TABLE_CELL_TYPE.text
//     },
//     {
//       id: uuidv4(),
//       label: 'Operator Type',
//       value: 'OperatorType',
//       type: TABLE_CELL_TYPE.text
//     },
//     {
//       id: uuidv4(),
//       label: 'Operation Time',
//       value: 'operationTime',
//       type: TABLE_CELL_TYPE.text
//     },
//     {
//       id: uuidv4(),
//       label: 'IP',
//       value: 'ip',
//       type: TABLE_CELL_TYPE.text
//     },
//     {
//       id: uuidv4(),
//       label: 'Operation Context',
//       value: 'operationContext',
//       type: TABLE_CELL_TYPE.text
//     },
//     {
//       id: uuidv4(),
//       label: 'Details',
//       value: 'Details',
//       type: TABLE_CELL_TYPE.text
//     }
//   ]

//   const handleRowChange = (e) => {
//     const limit = e.target.value
//     setRowsPerPage(limit)
//     setCurrentPage(0)
//     // dispatch(fetchAllPlayers({
//     //   limit,
//     //   offset: 0,
//     //   ...getValidFilters(filters)
//     // }))
//   }

//   useEffect(() => {
//     // dispatch(fetchAllPlayers({
//     //   limit: rowsPerPage,
//     //   offset: 0,
//     //   ...getValidFilters(filters)
//     // }))
//   }, [])

//   useEffect(() => {
//     if (allPlayersData) {
//       setCurrentPageRows(allPlayersData.rows)
//     }
//   }, [allPlayersData])

//   const pageChangeHandler = (_, value) => {
//     const newChangedPage = value - 1
//     if (currentPage !== newChangedPage) {
//       // dispatch(fetchAllPlayers({
//       //   limit: rowsPerPage,
//       //   offset: newChangedPage * rowsPerPage,
//       //   ...getValidFilters(filters)
//       // }))
//       setCurrentPage(newChangedPage)
//     }
//   }

//   const refetchPlayerList = () => {
//     // dispatch(fetchAllPlayers({
//     //   limit: rowsPerPage,
//     //   offset: currentPage * rowsPerPage,
//     //   ...getValidFilters(filters)
//     // }))
//   }

//   const handleDialogClose = (value) => {
//     setOpenDialog(false)
//   }

//   const handleFilters = (filterKey, filterValue) => {
//     if (filterKey === 'role') {
//       setFilters(prev => ({ ...prev, [filterKey]: filterValue.trim() }))
//     } else {
//       setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
//     }
//   }

//   const onSearchHandler = () => {
//     // dispatch(fetchAllPlayers({
//     //   limit: rowsPerPage,
//     //   offset: 0,
//     //   ...getValidFilters(filters)
//     // }))
//     setCurrentPage(0)
//   }

//   const onResetFilterHandler = () => {
//     // dispatch(fetchAllPlayers({
//     //   limit: rowsPerPage,
//     //   offset: 0,
//     //   ...getValidFilters(initialFilter)
//     // }))
//     setCurrentPage(0)
//     setFilters(initialFilter)
//   }

//   return {
//     t,
//     loading,
//     navigate,
//     tableColumns,
//     rowsPerPage,
//     handleRowChange,
//     currentPageRows,
//     currentPage,
//     setCurrentPageRows,
//     setCurrentPage,
//     pageChangeHandler,
//     allPlayersData,
//     openDialog,
//     handleDialogClose,
//     filters,
//     setFilters,
//     handleFilters,
//     onSearchHandler,
//     onResetFilterHandler,
//     updateStatusHandler,
//     operationTypeFilterOption
//   }
// }
