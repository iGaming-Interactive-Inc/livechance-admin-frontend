import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateRegistrationBonus } from 'redux-thunk/thunk/bonus'

export const useEditRegistrationBonus = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editRegistrationBonusSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(300, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 300 }))
      .required((props) => t('isRequired', props)),
    joiningBonusAmount: yup
      .number()
      .label(t('joiningBonusAmount'))
      .required((props) => t('isRequired', props)),
    daysToClear: yup
      .number()
      .label(t('daysToClear'))
      .required((props) => t('isRequired', props)),
    wageringMultiplier: yup
      .number()
      .label(t('wageringMultiplier'))
      .required((props) => t('isRequired', props)),
    // currencyCode: yup
    //   .string()
    //   .matches(/^\S+/, t('leadingSpaceNotAllowed'))
    //   .matches(/\S+$/, t('trailingSpaceNotAllowed'))
    //   .label(t('currencyCode'))
    //   .required((props) => t('isRequired', props)),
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
      state.wageringMultiplier && setFieldValue('wageringMultiplier', state.wageringMultiplier)
      // state.currencyCode && setFieldValue('currencyCode', state.currencyCode)
      state.description && setFieldValue('description', state.description)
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
      termsAndConditions: '',
      description: '',
      daysToClear: '',
      wageringMultiplier: '',
      // currencyCode: 'BRL',
      visibleInPromotions: false,
      active: false
    },
    validationSchema: editRegistrationBonusSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      for (const key in formValues) {
        data.append(key, formValues[key])
      }
      data.append('bonusId', state.id)
      data.append('visibleInPromotions', state.visibleInPromotions)
      dispatch(updateRegistrationBonus({
        data: data,
        onSuccess: () => navigate(`${ROUTE_PATHS.registrationBonus}/${state.id}/details`)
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
