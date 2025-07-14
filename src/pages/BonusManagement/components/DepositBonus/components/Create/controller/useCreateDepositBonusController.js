import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createDepositBonus } from 'redux-thunk/thunk/bonus'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useCreateDepositBonusController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createDepositBonusSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .min(3, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 3 }))
      .max(300, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 300 }))
      .required((props) => t('isRequired', props)),
    maxDepositBonusAmount: yup
      .number()
      .label(t('maxDepositBonusAmount'))
      // .min(1, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 1 }))
      // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
      .required((props) => t('isRequired', props)),
    minDeposit: yup
      .number()
      .label(t('minDeposit')),
    // .min(500, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 500 }))
    // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 })),
    daysToClear: yup
      .number()
      .label(t('daysToClear'))
      // .min(1, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 1 }))
      // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
      .required((props) => t('isRequired', props)),
    wageringMultiplier: yup
      .number()
      .label(t('wageringMultiplier'))
      // .min(1, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 1 }))
      // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
      .required((props) => t('isRequired', props)),
    deposit1: yup
      .number()
      .label(t('firstDeposit'))
      // .min(1, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 1 }))
      // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
      .required((props) => t('isRequired', props)),
    deposit2: yup
      .number()
      .label(t('secondDeposit'))
      // .min(1, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 1 }))
      // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
      .required((props) => t('isRequired', props)),
    deposit3: yup
      .number()
      .label(t('thirdDeposit'))
      // .min(1, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 1 }))
      // .max(10000, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 10000 }))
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

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      maxDepositBonusAmount: '',
      title: '',
      termsAndConditions: '',
      description: '',
      daysToClear: '',
      currencyCode: 'USD',
      minDeposit: '',
      wageringMultiplier: '',
      deposit1: '',
      deposit2: '',
      deposit3: '',
      active: true
    },
    validationSchema: createDepositBonusSchema,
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

      dispatch(createDepositBonus(
        {
          data: data,
          onSuccess: () => navigate(ROUTE_PATHS.depositBonus)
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
