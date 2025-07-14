import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { addCountry, fetchGamesProvider, updateProviderStatus } from 'redux-thunk/thunk/gameSetting'

const initialFilter = {
  name: '',
  providerId: ''
}

export const useGamesProviderController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allProvidersData = useSelector(
    (state) => state.gameSetting.gamesProviders
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filters, setFilters] = useState(initialFilter)
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [addCountryDialog, setAddCountryDialog] = useState(false)
  const [country, setCountry] = useState('')
  const [selectedProvider, setSelectedProvider] = useState(null)

  const enableDisableHandler = (data, action) => {
    setSelectedProvider(data)
    if (action === ACTION_TYPE.delete) {
      const title = data.status ? t('disableProvider') : t('enableProvider')

      const message = data.status
        ? t('doYouWantToDeactivateThisProvider')
        : t('doYouWantToActivateThisProvider')
      setOpenDialog({ show: true, message, title })
    }
  }

  const addCountryHandler = (data) => {
    setSelectedProvider(data)
    setAddCountryDialog(true)
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: 'Provider ID',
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
      label: 'Country',
      value: 'country',
      type: TABLE_CELL_TYPE.array
    },
    {
      id: uuidv4(),
      label: 'Aggregator ID',
      value: 'gameAggregatorId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: 'Logo',
      value: 'logo',
      type: TABLE_CELL_TYPE.image
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: 'Add Country',
      type: TABLE_CELL_TYPE.addCountryButton,
      onClick: addCountryHandler
    },
    {
      id: uuidv4(),
      label: t('action'),
      activeKey: 'status',
      type: TABLE_CELL_TYPE.actionEnableDisableCell,
      onClick: enableDisableHandler
    }
  ]

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleCountryDialogClose = (value) => {
    setAddCountryDialog(false)
    setCountry('')
  }

  const countryHandler = () => {
    const countryList = country.split(',')
    dispatch(
      addCountry({
        data: {
          id: selectedProvider.id,
          country: countryList
        },
        handleCountryDialogClose,
        onSuccess: refetchProvidersList
      })
    )
  }

  const updateStatusHandler = () => {
    dispatch(
      updateProviderStatus({
        data: {
          providerId: selectedProvider.id,
          status: !selectedProvider.status
        },
        handleDialogClose,
        onSuccess: refetchProvidersList
      })
    )
  }

  const refetchProvidersList = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchGamesProvider({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchGamesProvider({
        limit,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }

  useEffect(() => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchGamesProvider({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
  }, [])

  useEffect(() => {
    if (allProvidersData) {
      setCurrentPageRows(allProvidersData.rows)
    }
  }, [allProvidersData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      const filteredSearchValues = filterValues(filters)
      dispatch(
        fetchGamesProvider({
          limit: rowsPerPage,
          offset: newChangedPage * rowsPerPage,
          ...getValidFilters(filteredSearchValues)
        })
      )
      setCurrentPage(newChangedPage)
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters((prev) => ({ ...prev, [filterKey]: filterValue.trim() }))
  }

  const onSearchHandler = () => {
    const filteredSearchValues = filterValues(filters)
    dispatch(
      fetchGamesProvider({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
      })
    )
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    const filteredSearchValues = filterValues(initialFilter)
    dispatch(
      fetchGamesProvider({
        limit: rowsPerPage,
        offset: 0,
        ...getValidFilters(filteredSearchValues)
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
    allProvidersData,
    filters,
    setFilters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    handleDialogClose,
    openDialog,
    updateStatusHandler,
    addCountryDialog,
    setAddCountryDialog,
    handleCountryDialogClose,
    country,
    setCountry,
    addCountryHandler: countryHandler
  }
}
