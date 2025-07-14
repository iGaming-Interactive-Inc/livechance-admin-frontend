import { useTranslation } from 'react-i18next'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchSingleMonitorDetails } from 'redux-thunk/thunk/betterStack.thunk'

export const useMonitoringDetailsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { state } = useLocation()
  const { singleMonitoringDetails } = useSelector(state => state.betterStack)

  useEffect(() => {
    if (state.id) {
      dispatch(fetchSingleMonitorDetails({ monitorId: state.id }))
    }
  }, [])

  return {
    t,
    state,
    navigate,
    singleMonitoringDetails
  }
}
