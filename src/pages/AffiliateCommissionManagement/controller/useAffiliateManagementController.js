import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { settleAffiliateCommission, deleteAffiliate, fetchAffiliateCommission } from 'redux-thunk/thunk/affiliates'
import { getValidFilters, filterValues } from 'utils/common-function/index'

const initialFilter = {
  affiliateCode: ''
}

export const useAffiliateCommissionManagementController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const affiliateCommissions = useSelector(state => state.affiliates.affiliateCommissions)
  const loading = useSelector(state => state.loader.tableLoader)
  const [showDialog, setShowDialog] = useState(false)
  // eslint-disable-next-line
  const [selectedAffiliateId, setSelectedAffiliate] = useState(null)
  const [filters, setFilters] = useState(initialFilter)

  const buttonLoading = useSelector(state => state.loader.submitButtonLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('affiliateId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('settlementId'),
      value: 'settlementId',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('code'),
      value: 'code',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.text,
      label: t('profitCommissionAmount'),
      value: 'profitCommisionAmount'
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.text,
      label: t('wageredCommissionAmount'),
      value: 'wageredCommisionAmount'
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.text,
      label: t('status'),
      value: 'status'
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.settleButton,
      label: t('commission'),
      buttonText: t('settleCommission'),
      disable: true,
      onClick: (row) => {
        const data = {
          affiliateId: row.affiliateId,
          settlementId: row.settlementId
        }
        dispatch(settleAffiliateCommission({
          data,
          onSuccess: () => {
            dispatch(fetchAffiliateCommission({
              limit: rowsPerPage,
              offset: 0
            }))
          }
        }))
      }
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAffiliateCommission({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAffiliateCommission({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (affiliateCommissions) {
      setCurrentPageRows(affiliateCommissions.rows.map(affiliate => ({ ...affiliate, code: affiliate?.affiliates?.code || '' })))
    }
  }, [affiliateCommissions])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAffiliateCommission({
        limit: rowsPerPage,
        offset: newChangedPage * rowsPerPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const handleDialogClose = () => {
    setShowDialog(false)
  }

  const deleteAffiliateHandler = () => {
    dispatch(deleteAffiliate({
      affiliateId: selectedAffiliateId,
      onSuccess: () => {
        dispatch(fetchAffiliateCommission({
          limit: rowsPerPage,
          offset: 0
        }))
        setCurrentPage(0)
        handleDialogClose()
      }
    }))
  }

  const handleFilters = (filterKey, filterValue) => {
    setFilters(prev => ({ ...prev, [filterKey]: filterValue }))
  }

  const onSearchHandler = () => {
    dispatch(fetchAffiliateCommission({
      limit: rowsPerPage,
      offset: 0,
      ...getValidFilters(filterValues(filters))
    }))
    setCurrentPage(0)
  }

  const onResetFilterHandler = () => {
    dispatch(fetchAffiliateCommission({
      limit: rowsPerPage,
      offset: 0
    }))
    setCurrentPage(0)
    setFilters(initialFilter)
  }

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
    affiliateCommissions,
    buttonLoading,
    showDialog,
    handleDialogClose,
    deleteAffiliateHandler,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler
  }
}
