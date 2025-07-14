import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchDashboardData, fetchFinancialReport, fetchPAndLReport } from 'redux-thunk/thunk/dashboard'

export const useDashboardController = () => {
  const dispatch = useDispatch()
  const { loading, players, financialReport, pAndLreport } = useSelector(state => state.dashboard)
  useEffect(() => {
    dispatch(fetchDashboardData())
    dispatch(fetchFinancialReport())
    dispatch(fetchPAndLReport())
  }, [])

  return {
    loading,
    players,
    financialReport,
    pAndLreport
  }
}
