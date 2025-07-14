import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createOtherBonus } from 'redux-thunk/thunk/bonus'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useCreateOtherBonusController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createOtherBonusSchema = yup.object({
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
    claimedCount: yup
      .number()
      .label(t('claimedCount'))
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

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      title: '',
      joiningBonusAmount: '',
      daysToClear: '',
      description: '',
      termsAndConditions: '',
      visibleInPromotions: true,
      active: true
    },
    validationSchema: createOtherBonusSchema,
    onSubmit: async (formValues) => {
      console.log('formValues', formValues)

      dispatch(createOtherBonus(
        {
          data: { ...formValues, claimedCount: 1 },
          onSuccess: () => navigate(ROUTE_PATHS.otherBonus)
        }
      ))
    }
  })

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    loading,
    navigate
  }
}
