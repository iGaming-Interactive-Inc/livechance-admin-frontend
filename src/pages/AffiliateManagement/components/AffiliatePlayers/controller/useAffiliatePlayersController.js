import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAffiliateStats, fetchAllAffiliatedPlayers } from 'redux-thunk/thunk/affiliates'

export const useAffiliatePlayersController = () => {
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [tableRowsData, setTableRowsData] = useState([])
  const allAffiliatePlayersData = useSelector(state => state.affiliates.affiliatePlayers)
  const affiliateStatData = useSelector(state => state.affiliates.affiliateStats)
  const loading = useSelector(state => state.loader.tableLoader)

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('userId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('userName'),
      value: 'userName',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('email'),
      value: 'email',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('totalBetAmount'),
      value: 'totalBetAmount',
      type: TABLE_CELL_TYPE.amount
    },
    {
      id: uuidv4(),
      label: t('totalWinAmount'),
      value: 'totalWinAmount',
      type: TABLE_CELL_TYPE.amount
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'active',
      type: TABLE_CELL_TYPE.status
    }
  ]

  useEffect(() => {
    if (state) {
      dispatch(fetchAllAffiliatedPlayers({ affiliatedBy: state.code }))
      dispatch(fetchAffiliateStats({ affiliatedBy: state.code }))
    }
    // eslint-disable-next-line
  }, [state])

  useEffect(() => {
    if (allAffiliatePlayersData) {
      setTableRowsData(allAffiliatePlayersData.map(player => ({
        ...player,
        totalBetAmount: player.totalBetAmount || 0,
        totalWinAmount: player.totalWinAmount || 0
      })))
    }
    // eslint-disable-next-line
  }, [allAffiliatePlayersData])

  return {
    t,
    loading,
    state,
    navigate,
    tableColumns,
    tableRowsData,
    affiliateStatData
  }
}
