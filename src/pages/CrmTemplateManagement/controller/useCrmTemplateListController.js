import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { AUTOMATIC_MAILS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllCrm } from 'redux-thunk/thunk/crmTemplate'
import { openWarningToaster } from 'utils/common-services/toaster.services'

export const useCrmTemplateListController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [selectedCrm, setSelectedCrm] = useState(null)
  const [showScheduleMailDialog, setShowScheduleMailDialog] = useState(false)
  const [currentPageRows, setCurrentPageRows] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const allCrmData = useSelector(state => state.crm.allCrm)
  const loading = useSelector(state => state.loader.tableLoader)

  const editHandler = (data) => {
    navigate(`/crm-template/${data.id}/edit`, { state: data })
  }

  const scheduleMailHandler = (data) => {
    if (AUTOMATIC_MAILS.includes(data?.category)) {
      openWarningToaster(dispatch, "Automatic mails can't be scheduled")
    } else {
      setSelectedCrm(data)
      setShowScheduleMailDialog(true)
    }
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('id'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('category'),
      value: 'category',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('subject'),
      value: 'subject',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('lastModified'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('action'),
      activeKey: 'active',
      type: TABLE_CELL_TYPE.crmTemplateAction,
      onEditClick: editHandler,
      onScheduleClick: scheduleMailHandler
    }
  ]

  const handleRowChange = (e) => {
    const limit = e.target.value
    setRowsPerPage(limit)
    setCurrentPage(0)
    dispatch(fetchAllCrm({
      limit,
      offset: 0
    }))
  }

  useEffect(() => {
    dispatch(fetchAllCrm({
      limit: rowsPerPage,
      offset: 0
    }))
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allCrmData) {
      setCurrentPageRows(allCrmData.rows)
    }
  }, [allCrmData])

  const pageChangeHandler = (_, value) => {
    const newChangedPage = value - 1
    if (currentPage !== newChangedPage) {
      dispatch(fetchAllCrm({
        limit: rowsPerPage,
        offset: rowsPerPage * newChangedPage
      }))
      setCurrentPage(newChangedPage)
    }
  }

  const closeScheduleMailDialog = () => {
    setShowScheduleMailDialog(false)
    setSelectedCrm(null)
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
    allCrmData,
    showScheduleMailDialog,
    closeScheduleMailDialog,
    selectedCrm
  }
}
