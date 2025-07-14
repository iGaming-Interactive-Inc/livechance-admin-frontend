import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchCasinoCatagories, fetchCasinoGames, fetchGamesProvider, updateGamesSortOrder } from 'redux-thunk/thunk/gameSetting'
import useSortOrder from 'hooks/useSortOrder'

const initialFilter = {
  gameName: '',
  gameCategory: '',
  gameCode: '',
  status: ''
}

export const useOrderGamesController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { gamesProviders, casinoCategories, casinoGamesList } = useSelector((state) => state.gameSetting)
  const buttonLoading = useSelector(state => state.loader.submitButtonLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(15)
  const [filters, setFilters] = useState(initialFilter)
  const [providerFilterOption, setProviderFilterOption] = useState([{ id: uuidv4(), label: t('all'), value: '' }])
  const [categoryFilterOption, setCategoryFilterOption] = useState([{ id: uuidv4(), label: t('all'), value: '' }])
  const [checked, setChecked] = useState([])

  const handleToggle = (value) => () => {
    const currentIndex = checked.findIndex(element => element.id === value.id)
    const newChecked = [...checked]

    if (currentIndex === -1) {
      newChecked.push(value)
    } else {
      newChecked.splice(currentIndex, 1)
    }
    setChecked(newChecked)
  }

  const statusFilterOption = [
    { id: uuidv4(), label: t('all'), value: '' },
    { id: uuidv4(), label: t('active'), value: true },
    { id: uuidv4(), label: t('inactive'), value: false }
  ]
  const handleRowsOrderChange = (rows) => {
    setChecked(rows)
  }

  const refetchGamesList = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handleApplyChanges = (updatedOrder) => {
    dispatch(updateGamesSortOrder({
      data: updatedOrder,
      onSuccess: refetchGamesList
    }))
  }

  const {
    onDragEnd,
    handleSave,
    isOrderChanged
  } = useSortOrder({ currentPageRows: checked, handleRowsOrderChange, handleApplyChanges })

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoGames({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handlePageChange = (_, value) => {
    const newChangedPage = +value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        fetchCasinoGames({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    if (filterKey === 'gameName') {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
    } else {
      setFilters((prev) => ({ ...prev, [filterKey]: filterValue }))
    }
  }

  const handleOnSearch = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
  }

  const handleOnResetFilter = () => {
    const filteredSearchValues = filterValues(initialFilter)
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
    setFilters(initialFilter)
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchCasinoGames({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    dispatch(fetchGamesProvider())
    dispatch(fetchCasinoCatagories())
  }, [])

  useEffect(() => {
    if (casinoGamesList) {
      setCurrentPageRows(casinoGamesList.rows)
      // setChecked(casinoGames.rows
      //   ?.filter(game => game.sortOrder)
      //   ?.sort((gameOne, gameTwo) => gameOne?.sortOrder - gameTwo?.sortOrder))
    }
  }, [casinoGamesList])

  useEffect(() => {
    if (gamesProviders?.rows) {
      setProviderFilterOption(prevState =>
        [...prevState, ...gamesProviders?.rows?.map(provider => {
          return {
            id: provider?.providerId,
            label: provider?.name,
            value: provider?.name
          }
        })])
    }
  }, [gamesProviders])

  useEffect(() => {
    if (casinoCategories?.rows) {
      setCategoryFilterOption(prevState =>
        [...prevState, ...casinoCategories?.rows?.map(category => {
          return {
            id: uuidv4(),
            label: category?.gameCategory,
            value: category?.gameCategory
          }
        })])
    }
  }, [casinoCategories])

  return {
    t,
    navigate,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    setCurrentPageRows,
    setCurrentPage,
    handlePageChange,
    casinoGames: casinoGamesList,
    filters,
    setFilters,
    handleFilters,
    handleOnSearch,
    handleOnResetFilter,
    providerFilterOption,
    statusFilterOption,
    categoryFilterOption,
    onDragEnd,
    handleSave,
    isOrderChanged,
    handleToggle,
    checked,
    buttonLoading
  }
}
