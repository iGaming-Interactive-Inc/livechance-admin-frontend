import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { getValidFilters, filterValues } from 'utils/common-function/index'
import { fetchUserFeedBacks } from 'redux-thunk/thunk/feedback'

const initialFilter = {
  search: '',
  sortingBy: 'createdAt',
  sortingOrder: 'DESC'
}

export const useUserFeedBackFormController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [filters, setFilters] = useState(initialFilter)
  const allUserFeedBackData = useSelector(state => state.userFeedBacks.allUserFeedBacks)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const sortingByFilterOption = [
    { id: uuidv4(), label: t('createdAt'), value: 'createdAt' },
    { id: uuidv4(), label: t('userId'), value: 'Uid' }
  ]

  const sortingOrderFilterOption = [
    { id: uuidv4(), label: t('ascending'), value: 'ASC' },
    { id: uuidv4(), label: t('descending'), value: 'DESC' }
  ]

  // const editOrDisableHandler = (data, action) => {
  //   setSelectedSponsor(data)
  //   if (action === ACTION_TYPE.update) {
  //     navigate(`/sponsors/${data.id}/edit`, { state: data })
  //   }
  //   if (action === ACTION_TYPE.delete) {
  //     const title = data.enabled
  //       ? t('disableSponsor')
  //       : t('enableSponsor')

  //     const message = data.enabled
  //       ? t('doYouWantToDisableThisSponsor')
  //       : t('doYouWantToEnableThisSponsor')
  //     setOpenDialog({ show: true, message, title })
  //   }
  // }

  // const updateStatusHandler = () => {
  //   dispatch(updateSponsorStatus({
  //     data: {
  //       sponsorId: selectedSponsor.id,
  //       status: !selectedSponsor.enabled
  //     },
  //     handleDialogClose,
  //     onSuccess: refetchSponsorList
  //   }))
  // }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('User Id'),
      key: 'id',
      value: 'user',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('User Name'),
      key: 'userName',
      value: 'user',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('Email'),
      key: 'email',
      value: 'user',
      type: TABLE_CELL_TYPE.object
    },
    {
      id: uuidv4(),
      label: t('Rating'),
      value: 'rating',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('comments'),
      value: 'feedbackText',
      type: TABLE_CELL_TYPE.longText
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    }
    // {
    //   id: uuidv4(),
    //   label: t('action'),
    //   value: 'action',
    //   activeKey: 'enabled',
    //   type: TABLE_CELL_TYPE.editAndDisableCell,
    //   onClick: editOrDisableHandler
    // }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchUserFeedBacks({
      limit,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
  }

  useEffect(() => {
    dispatch(fetchUserFeedBacks({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allUserFeedBackData) {
      setCurrentPageRows(allUserFeedBackData.rows)
    }
  }, [allUserFeedBackData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchUserFeedBacks({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage,
        ...getValidFilters(filterValues(filters))
      }))
      setCurrentPage(newChangedPage)
    }
  }

  // const refetchSponsorList = () => {
  //   dispatch(fetchUserFeedBacks({
  //     limit: rowsPerPage,
  //     offset: currentPage * rowsPerPage,
  //     ...getValidFilters(filterValues(filters))
  //   }))
  // }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onSearchHandler = () => {
    dispatch(fetchUserFeedBacks({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchUserFeedBacks({
      limit: rowsPerPage,
      offset: 0
    }))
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
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    sortingByFilterOption,
    sortingOrderFilterOption,
    pageChangeHandler,
    allUserFeedBackData,
    openDialog,
    handleDialogClose
    // updateStatusHandler
  }
}
