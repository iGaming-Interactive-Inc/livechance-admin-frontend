import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateOtherBonus } from 'redux-thunk/thunk/bonus'

export const useEditOtherBonusController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editOtherBonusSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(300, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 300 }))
      .required((props) => t('isRequired', props)),
    joiningBonusAmount: yup
      .number()
      .label(t('bonusAmount'))
      .required((props) => t('isRequired', props)),
    daysToClear: yup
      .number()
      .label(t('daysToClear'))
      .required((props) => t('isRequired', props)),
    claimedCount: yup
      .number()
      .label(t('claimedCount'))
      .required((props) => t('isRequired', props)),
    description: yup
      .string()
      .label(t('description'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(300, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 300 }))
      .required((props) => t('isRequired', props)),
    termsAndConditions: yup
      .string()
      .label(t('termsAndConditions'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
      .required((props) => t('isRequired', props)),
    visibleInPromotions: yup
      .boolean()
      .label(t('visibleInPromotions'))
      .required((props) => t('isRequired', props)),
    active: yup
      .boolean()
      .label(t('active'))
      .required((props) => t('isRequired', props))
  })

  useEffect(() => {
    if (state) {
      state.promotionTitle && setFieldValue('title', state.promotionTitle)
      state.joiningBonusAmount && setFieldValue('joiningBonusAmount', state.joiningBonusAmount)
      state.daysToClear && setFieldValue('daysToClear', state.daysToClear)
      state.description && setFieldValue('description', state.description)
      state.claimedCount && setFieldValue('claimedCount', state.claimedCount)
      state.termsAndConditions && setFieldValue('termsAndConditions', state.termsAndConditions)
      setFieldValue('active', state.active)
      setFieldValue('visibleInPromotions', state.visibleInPromotions)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      title: '',
      joiningBonusAmount: '',
      claimedCount: '',
      daysToClear: '',
      description: '',
      termsAndConditions: '',
      visibleInPromotions: false,
      active: false
    },
    validationSchema: editOtherBonusSchema,
    onSubmit: async (formValues) => {
      dispatch(updateOtherBonus({
        data: { bonusId: state.id, ...formValues },
        onSuccess: () => navigate(ROUTE_PATHS.otherBonus)
      }))
    }
  })

  return {
    navigate,
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    state,
    loading,
    setFieldValue
  }
}
