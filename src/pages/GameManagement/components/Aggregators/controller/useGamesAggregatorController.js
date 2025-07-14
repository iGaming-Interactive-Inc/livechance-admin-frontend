import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchGamesAggregators } from 'redux-thunk/thunk/gameSetting'

export const useGamesAggregatorController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allAggregatorsData = useSelector(
    (state) => state.gameSetting.gamesAggregators
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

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
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(
      fetchGamesAggregators({
        limit,
        offset: 0
      })
    )
  }

  useEffect(() => {
    dispatch(
      fetchGamesAggregators({
        limit: rowsPerPage,
        offset: 0
      })
    )
  }, [])

  useEffect(() => {
    if (allAggregatorsData) {
      setCurrentPageRows(allAggregatorsData.rows)
    }
  }, [allAggregatorsData])

  const handlePageChange = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(
        fetchGamesAggregators({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleOnSearch = () => {
    dispatch(
      fetchGamesAggregators({
        limit: rowsPerPage,
        offset: 0
      })
    )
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
    handlePageChange,
    allAggregatorsData,
    handleOnSearch
  }
}
