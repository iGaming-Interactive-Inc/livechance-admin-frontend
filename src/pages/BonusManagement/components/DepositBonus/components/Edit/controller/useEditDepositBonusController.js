import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateDepositBonus } from 'redux-thunk/thunk/bonus'

export const useEditDepositBonusController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editBonusSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(300, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 300 }))
      .required((props) => t('isRequired', props)),
    maxDepositBonusAmount: yup
      .number()
      .label(t('maxDepositBonusAmount'))
      .required((props) => t('isRequired', props)),
    minDeposit: yup
      .number()
      .label(t('minDeposit')),
    daysToClear: yup
      .number()
      .label(t('daysToClear'))
      .required((props) => t('isRequired', props)),
    wageringMultiplier: yup
      .number()
      .label(t('wageringMultiplier'))
      .required((props) => t('isRequired', props)),
    deposit1: yup
      .number()
      .label(t('firstDeposit'))
      .required((props) => t('isRequired', props)),
    deposit2: yup
      .number()
      .label(t('secondDeposit'))
      .required((props) => t('isRequired', props)),
    deposit3: yup
      .number()
      .label(t('thirdDeposit'))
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
    active: yup
      .boolean()
      .label(t('active'))
      .required((props) => t('isRequired', props))
  })

  useEffect(() => {
    if (state) {
      state.promotionTitle && setFieldValue('title', state.promotionTitle)
      state.maxDepositBonusAmount && setFieldValue('maxDepositBonusAmount', state.maxDepositBonusAmount)
      state.minDeposit && setFieldValue('minDeposit', state.minDeposit)
      state.daysToClear && setFieldValue('daysToClear', state.daysToClear)
      state.wageringMultiplier && setFieldValue('wageringMultiplier', state.wageringMultiplier)
      state.bonusPercent.deposit1 && setFieldValue('deposit1', state.bonusPercent.deposit1)
      state.bonusPercent.deposit2 && setFieldValue('deposit2', state.bonusPercent.deposit2)
      state.bonusPercent.deposit2 && setFieldValue('deposit3', state.bonusPercent.deposit2)
      // state.currencyCode && setFieldValue('currencyCode', state.currencyCode)
      state.description && setFieldValue('description', state.description)
      state.termsAndConditions && setFieldValue('termsAndConditions', state.termsAndConditions)
      setFieldValue('active', state.active)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      title: '',
      maxDepositBonusAmount: '',
      minDeposit: '',
      daysToClear: '',
      wageringMultiplier: '',
      deposit1: '',
      deposit2: '',
      deposit3: '',
      // currencyCode: 'BRL',
      description: '',
      termsAndConditions: '',
      active: false
    },
    validationSchema: editBonusSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      const values = {}
      for (const key in formValues) {
        if ((key === 'deposit1') || (key === 'deposit2') || (key === 'deposit3')) {
          values.percentage = { ...values.percentage, [key]: formValues[key] }
        } else {
          data.append(key, formValues[key])
        }
      }
      data.append('percentage', JSON.stringify(values.percentage))
      data.append('claimedCount', 1)
      data.append('bonusId', state.id)

      dispatch(updateDepositBonus({
        data: data,
        onSuccess: () => navigate(`${ROUTE_PATHS.depositBonus}/${state.id}/details`)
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
