import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateReferralBonus } from 'redux-thunk/thunk/bonus'

export const useEditReferralBonusController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editReferralBonusSchema = yup.object({
    amount: yup
      .string()
      .label(t('amount'))
      .test(
        'is-number-greater-than-0',
        'Minimum amount should be more than 0',
        (val) => val !== undefined ? val > 0 : true
      )
      .required((props) => t('isRequired', props)),
    currencyId: yup
      .string()
      .label(t('currencyId'))
      .required((props) => t('isRequired', props)),
    title: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('title')),
    termsAndConditions: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('termsAndConditions')),
    file: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type)))

  })

  useEffect(() => {
    if (state) {
      setFieldValue('amount', state.amount)
      setFieldValue('currencyId', state.currencyId)
      state.title && setFieldValue('title', state.title)
      state.termsAndConditions && setFieldValue('termsAndConditions', state.termsAndConditions)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { touched, handleSubmit, setFieldValue, values, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      amount: '',
      currencyId: null,
      title: '',
      termsAndConditions: '',
      file: null
    },
    validationSchema: editReferralBonusSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      data.append('id', state.id)
      data.append('amount', formValues.amount)
      data.append('currencyId', formValues.currencyId)
      data.append('title', formValues.title)
      data.append('termsAndConditions', formValues.termsAndConditions)
      data.append('imageFile', formValues.file)

      dispatch(updateReferralBonus({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.bonus)
      }))
    }
  })

  const handleCurrencyChange = (currencyOption) => {
    const selectedCurrency = currencyOption || { label: '', value: '' }
    setFieldValue('currencyId', selectedCurrency?.value)
  }

  return {
    navigate,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors,
    t,
    state,
    touched,
    loading,
    handleCurrencyChange
  }
}
