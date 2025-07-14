import { useEffect, useState } from 'react'
import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { createAffiliate, deleteAffiliate, fetchAllAffiliates } from 'redux-thunk/thunk/affiliates'

export const useAffiliateManagementController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const allAffiliatesData = useSelector(state => state.affiliates.allAffiliates)
  const loading = useSelector(state => state.loader.tableLoader)
  const [showDialog, setShowDialog] = useState(false)
  const [selectedAffiliateId, setSelectedAffiliate] = useState(null)
  const buttonLoading = useSelector(state => state.loader.submitButtonLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const createAffiliateSchema = yup.object({
    affiliateCode: yup
      .string()
      .label(t('affiliateCode'))
      .matches(/^\S*$/, 'Space not allowed.')
      .min(10, (props) => t('must have atleast 10 characters', { ...props, minNumber: 10 }))
      .required((props) => t('isRequired', props))
  })

  const { handleSubmit, values, handleChange, errors, resetForm } = useFormik({
    initialValues: { affiliateCode: '' },
    validationSchema: createAffiliateSchema,
    onSubmit: async (data) => {
      dispatch(createAffiliate({
        data,
        onSuccess: () => {
          dispatch(fetchAllAffiliates({
            limit: rowsPerPage,
            offset: 0
          }))
          resetForm()
          setCurrentPage(0)
        }
      }))
    }
  })

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('affiliateId'),
      value: 'id',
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
      label: t('url'),
      value: 'url',
      type: TABLE_CELL_TYPE.link
    },
    {
      id: uuidv4(),
      label: t('totalClicks'),
      value: 'totalClicks',
      type: TABLE_CELL_TYPE.integer
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.button,
      label: t('associatedPlayers'),
      buttonText: t('View players'),
      onClick: (row) => {
        navigate(`${ROUTE_PATHS.affiliates}/${row.id}/users`, {
          state: row,
          replace: true
        })
      }
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.button,
      label: t('affiliateCommission'),
      buttonText: t('setEditAffiliateCommission'),
      onClick: (row) => {
        navigate(`${ROUTE_PATHS.affiliates}/${row.id}/commission`, {
          state: row,
          replace: true
        })
      }
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.text,
      label: t('profitPercent'),
      value: 'profitCommisionPercentage'
    },
    {
      id: uuidv4(),
      type: TABLE_CELL_TYPE.text,
      label: t('wageredPercent'),
      value: 'wageredCommisionPercentage'
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('action'),
      type: TABLE_CELL_TYPE.deleteIconButton,
      onClick: (row) => {
        setSelectedAffiliate(row.id)
        setShowDialog(true)
      }
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllAffiliates({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllAffiliates({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allAffiliatesData) {
      setCurrentPageRows(allAffiliatesData.rows.map(affiliate => ({ ...affiliate, totalClicks: affiliate.affiliateStats.totalClicks, profitCommisionPercentage: affiliate?.affiliateCommision?.profitCommisionPercentage || '0', wageredCommisionPercentage: affiliate?.affiliateCommision?.wageredCommisionPercentage || '0' })))
    }
  }, [allAffiliatesData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllAffiliates({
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
        dispatch(fetchAllAffiliates({
          limit: rowsPerPage,
          offset: 0
        }))
        setCurrentPage(0)
        handleDialogClose()
      }
    }))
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
    allAffiliatesData,
    buttonLoading,
    showDialog,
    handleDialogClose,
    deleteAffiliateHandler,
    handleSubmit,
    values,
    handleChange,
    errors
  }
}
