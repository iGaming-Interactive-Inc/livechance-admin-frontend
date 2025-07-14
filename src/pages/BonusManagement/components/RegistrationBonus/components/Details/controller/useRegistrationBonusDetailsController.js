import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getBonusDetails } from 'redux-thunk/thunk/bonus'

export const useRegistrationBonusDetailsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { bonusId } = useParams()
  const { bonusDetails, loading } = useSelector(state => state.bonus)

  useEffect(() => {
    if (bonusId) {
      dispatch(getBonusDetails({ bonusId }))
    }
    // eslint-disable-next-line
  }, [bonusId])

  return {
    t,
    bonusId,
    navigate,
    bonusDetails,
    loading
  }
}
