import { clone, isArray } from 'lodash'
import { useState } from 'react'
import { getValidFilters, isValidDate } from 'utils/common-function/index'

export const useFilter = ({
  initialFilterState,
  tabIndexWiseFilter,
  setCurrentPage,
  fetchAllDataThunk
}) => {
  const [filters, setFilters] = useState(initialFilterState)
  const [appliedFilters, setAppliedFilters] = useState({})
  const [openFilterDialog, setOpenFilterDialog] = useState(false)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filterCurrentIndex, setFilterIndex] = useState(0)

  const handleOpenFilterDialog = () => {
    setOpenFilterDialog(true)
  }

  const handleCloseFilterDialog = () => {
    setOpenFilterDialog(false)
  }

  const handleFilterIndexChange = (_, newValue) => {
    setFilterIndex(newValue)
  }

  const onStartDateFilterChange = (newValue) => {
    if (newValue) setFilters(prev => ({ ...prev, startTime: isValidDate(newValue, 'start') }))
  }

  const onEndDateFilterChange = (newValue) => {
    if (newValue) setFilters(prev => ({ ...prev, endTime: isValidDate(newValue, 'end') }))
  }

  const resetFilters = () => {
    fetchAllDataThunk({
      limit: rowsPerPage,
      page: 1
    })
    setCurrentPage(1)
    setFilters(initialFilterState)
    setAppliedFilters([])
  }

  const onFilterHandler = (customFilter = filters, closeDialog = true) => {
    fetchAllDataThunk({
      limit: rowsPerPage,
      page: 1,
      filters: getValidFilters(customFilter)
    })
    setCurrentPage(1)
    setAppliedFilters(getValidFilters(customFilter))
    if (closeDialog) {
      handleCloseFilterDialog()
    }
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    fetchAllDataThunk({
      limit,
      page: 1,
      filters: getValidFilters(appliedFilters)
    })
  }

  const removeChipFilters = (filterKeys) => {
    const newFilter = clone(filters)
    if (isArray(filterKeys)) {
      filterKeys.forEach(key => {
        newFilter[key] = initialFilterState[key]
      })
    } else {
      newFilter[filterKeys] = initialFilterState[filterKeys]
    }
    setFilters(newFilter)
    setAppliedFilters(getValidFilters(newFilter))
    onFilterHandler(newFilter, false)
  }

  // Used to determine whether need to show badge on specific filter tab index
  const checkAppliedFilters = (index) => {
    let check = false
    Object.keys(getValidFilters(appliedFilters)).forEach(key => {
      if (tabIndexWiseFilter[index].includes(key)) {
        check = true
      }
    })
    return check
  }

  // Used to check whether filter/chip belongs to specific tab section or not
  const filterChipByIndex = (index, key) => tabIndexWiseFilter[index].includes(key)

  // function to remove all filters of specific section by index
  const handleResetByTypeIndex = (index) => removeChipFilters(tabIndexWiseFilter[index])

  return {
    filters,
    appliedFilters,
    openFilterDialog,
    resetFilters,
    handleFilters,
    onFilterHandler,
    removeChipFilters,
    filterChipByIndex,
    handleResetByTypeIndex,
    checkAppliedFilters,
    handleOpenFilterDialog,
    handleCloseFilterDialog,
    onStartDateFilterChange,
    onEndDateFilterChange,
    handleFilterIndexChange,
    filterCurrentIndex,
    handleRowChange,
    rowsPerPage
  }
}
