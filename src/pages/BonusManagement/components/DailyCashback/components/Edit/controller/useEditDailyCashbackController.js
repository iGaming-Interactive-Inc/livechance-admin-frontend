import { useEffect } from 'react'
import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS, BONUS_STATUS } from 'utils/constants/index'
import { updateBonus } from 'redux-thunk/thunk/bonus'
import { appendMultipleToFormData } from 'utils/common-function/index'

export const useEditDailyCashbackController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editDailyCashbackSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(300, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 300 }))
      .required((props) => t('isRequired', props)),
    claimedCount: yup
      .number()
      .label(t('claimedCount'))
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
    directCreditPercent: yup
      .number()
      .label('Cashback Percentage')
      .required((props) => t('isRequired', props)),
    active: yup
      .boolean()
      .label(t('active'))
      .required((props) => t('isRequired', props)),
    visibleInPromotions: yup
      .boolean()
      .label(t('visibleInPromotions'))
      .required((props) => t('isRequired', props)),
    imageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type)))
  })

  useEffect(() => {
    if (state) {
      state.promotionTitle && setFieldValue('title', state.promotionTitle)
      state.daysToClear && setFieldValue('daysToClear', state.daysToClear)
      state.description && setFieldValue('description', state.description)
      state.termsAndConditions && setFieldValue('termsAndConditions', state.termsAndConditions)
      state.claimedCount && setFieldValue('claimedCount', state.claimedCount)
      state.directCreditPercent && setFieldValue('directCreditPercent', state.directCreditPercent)
      setFieldValue('active', state.active)
      setFieldValue('visibleInPromotions', state.visibleInPromotions)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      title: '',
      claimedCount: '',
      directCreditPercent: '',
      description: '',
      termsAndConditions: '',
      daysToClear: '',
      active: false,
      visibleInPromotions: false,
      imageFile: null
    },
    validationSchema: editDailyCashbackSchema,
    onSubmit: async (formValues) => {
      console.log('formValues', formValues)

      const
        {
          title,
          claimedCount,
          directCreditPercent,
          description,
          termsAndConditions,
          daysToClear,
          active,
          visibleInPromotions,
          imageFile
        } = formValues

      const data = appendMultipleToFormData({
        bonusId: state.id,
        title,
        claimedCount,
        directCreditPercent,
        termsAndConditions,
        daysToClear,
        description,
        active,
        visibleInPromotions,
        imageFile,
        type: BONUS_STATUS.CASHBACk
      })

      console.log('data', data)

      dispatch(updateBonus({
        data: data,
        onSuccess: () => navigate(`${ROUTE_PATHS.cashback}`)
      }))
    }
  })

  return {
    navigate,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors,
    t,
    state,
    loading
  }
}
