import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { deleteBetterStackIntegration, fetchAllIntegrations } from 'redux-thunk/thunk/betterStack.thunk'
import { TABLE_CELL_TYPE } from 'utils/constants/index'

const useListBSIntegrationController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { allIntegration, loading } = useSelector((state) => state.betterStack)

  const [currentPageRows, setCurrentPageRows] = useState([])

  const onDeleteHandler = (data) => {
    dispatch(fetchAllIntegrations())
  }
  const deleteAndViewButton = (data, action) => {
    if (action === 'view') {
      console.log('✌️data --->', data)
      navigate(`/betterstack-integration/${data.id}/details`, {
        state: data
      })
    } else if (action === 'delete') {
      dispatch(deleteBetterStackIntegration({
        monitorId: data.id,
        onSuccess: onDeleteHandler
      }))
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
      label: t('name'),
      value: 'attributes.pronounceable_name',
      type: TABLE_CELL_TYPE.nestedValue
    },
    {
      id: uuidv4(),
      label: t('url'),
      value: 'attributes.url',
      type: TABLE_CELL_TYPE.nestedValue
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'attributes.status',
      type: TABLE_CELL_TYPE.nestedValue
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      type: TABLE_CELL_TYPE.deleteAndViewButton,
      onClick: deleteAndViewButton
    }
  ]

  useEffect(() => {
    setCurrentPageRows(allIntegration?.monitors?.data)
  }, [allIntegration])

  useEffect(() => {
    dispatch(fetchAllIntegrations())
  }, [])

  return {
    t,
    tableColumns,
    allIntegration,
    loading,
    currentPageRows
  }
}

export default useListBSIntegrationController
