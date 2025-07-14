import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchCrashGameReport } from 'redux-thunk/thunk/gameReports'

export const useCrashGameReportController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const crashGameReportsData = useSelector(state => state.gameReports.crashGameReport)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('userName'),
      value: 'username',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('walletAddress'),
      value: 'walletAddress',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('amount'),
      value: 'amount',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('currency'),
      value: 'currency',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('requestedAt'),
      value: 'requestedAt',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('actionedAt'),
      value: 'actionedAt',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      type: TABLE_CELL_TYPE.actionCell
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchCrashGameReport({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchCrashGameReport({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (crashGameReportsData) {
      setCurrentPageRows(crashGameReportsData.rows)
    }
  }, [crashGameReportsData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchCrashGameReport({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  // const fetchAllData = () => {
  //   fetchCrashGameReport({
  //     limit: rowsPerPage,
  //     offset: currentPage * rowsPerPage
  //   })
  // }

  return {
    t,
    loading,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    setCurrentPageRows,
    setCurrentPage,
    pageChangeHandler,
    crashGameReportsData
  }
}
