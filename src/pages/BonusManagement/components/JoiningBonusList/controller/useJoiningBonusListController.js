import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { pick } from 'lodash'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, ROUTE_PATHS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllJoiningBonus, updateJoiningBonusStatus } from 'redux-thunk/thunk/bonus'

export const useJoiningBonusListController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const allJoiningBonus = useSelector(state => state.bonus.allJoiningBonus)
  const loading = useSelector(state => state.bonus.joiningBonusListLoading)
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedBonus, setSelectedBonus] = useState(null)
  const [joiningBonusTableData, setJoiningBonusTableData] = useState(null)

  const editOrDisableHandler = (data, action) => {
    setSelectedBonus(allJoiningBonus[0])
    if (action === ACTION_TYPE.update) {
      navigate(`${ROUTE_PATHS.bonus}/${allJoiningBonus[0].id}/edit-joining-bonus`, { state: allJoiningBonus[0] })
    }
    if (action === ACTION_TYPE.delete) {
      const title = allJoiningBonus[0].status
        ? t('disableBonus')
        : t('enableBonus')

      const message = allJoiningBonus[0].status
        ? t('doYouWantToDisableBonus')
        : t('doYouWantToEnableBonus')
      setOpenDialog({ show: true, message, title })
    }
  }

  useEffect(() => {
    dispatch(fetchAllJoiningBonus())
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allJoiningBonus) {
      const bonusCurrencyLimitData = [
        { keyName: 'Min Deposit', ...allJoiningBonus[0].minDeposit },
        { keyName: 'Max Bonus', ...allJoiningBonus[0].maxBonus },
        { keyName: 'Percentage', ...allJoiningBonus[0].percentage }
      ]
      const joiningBonusOtherDetails = [pick(allJoiningBonus[0], ['title', 'status', 'imageUrl', 'updatedAt'])]
      setJoiningBonusTableData({ joiningBonusOtherDetails, bonusCurrencyLimitData })
    }
  }, [allJoiningBonus])

  const bonusCurrencyLimitColumns = [
    {
      id: uuidv4(),
      label: t('#'),
      value: 'keyName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('BRL'),
      value: 'BRL',
      type: TABLE_CELL_TYPE.text
    }
  ]

  const otherBonusDetailColumn = [
    {
      id: uuidv4(),
      label: t('title'),
      value: 'title',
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
      label: t('updatedAt'),
      value: 'updatedAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      activeKey: 'status',
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const refetchBonusList = () => {
    setOpenDialog(false)
    dispatch(fetchAllJoiningBonus())
  }

  const handleStatusUpdate = () => {
    const data = {
      joiningBonusId: selectedBonus.id,
      status: !selectedBonus.status
    }

    dispatch(updateJoiningBonusStatus({
      data,
      onSuccess: refetchBonusList
    }))
  }

  return {
    t,
    loading,
    navigate,
    openDialog,
    handleDialogClose,
    handleStatusUpdate,
    allJoiningBonus,
    joiningBonusTableData,
    otherBonusDetailColumn,
    bonusCurrencyLimitColumns

  }
}
