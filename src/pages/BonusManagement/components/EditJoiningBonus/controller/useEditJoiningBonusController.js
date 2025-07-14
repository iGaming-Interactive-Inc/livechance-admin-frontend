import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateJoiningBonus } from 'redux-thunk/thunk/bonus'

export const useEditJoiningBonusController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editJoiningBonusSchema = yup.object({
    BRLMinDeposit: yup
      .number()
      .label(t('BRLMinDeposit'))
      .min(0, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 0 }))
      .required((props) => t('isRequired', props)),
    BRLMaxBonus: yup
      .number()
      .label(t('BRLMaxBonus'))
      .min(0, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 0 }))
      .required((props) => t('isRequired', props)),
    BRLPercentage: yup
      .number()
      .label(t('BRLPercentage'))
      .min(0, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 0 }))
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

  const { handleSubmit, values, setFieldValue, handleChange, errors } = useFormik({
    initialValues: {
      id: state?.id,
      BRLMaxBonus: state?.maxBonus.BRL,
      BRLMinDeposit: state?.minDeposit.BRL,
      BRLPercentage: state?.percentage.BRL,
      title: state?.title,
      termsAndConditions: state?.termsAndConditions,
      status: state?.status,
      file: null

    },
    validationSchema: editJoiningBonusSchema,
    onSubmit: (formValues) => {
      const formattedData = getFormattedData(formValues)
      extraKeys.forEach(key => {
        delete formattedData[key]
      })

      const data = new FormData()
      data.append('id', state.id)
      data.append('minDeposit', JSON.stringify(formattedData.minDeposit))
      data.append('maxBonus', JSON.stringify(formattedData.maxBonus))
      data.append('percentage', JSON.stringify(formattedData.percentage))
      data.append('status', formattedData.status)
      data.append('title', formattedData.title)
      data.append('termsAndConditions', formattedData.termsAndConditions)
      data.append('imageFile', formattedData.file)

      dispatch(updateJoiningBonus({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.bonus)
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

const extraKeys = ['BRLMinDeposit', 'BRLMaxBonus', 'BRLPercentage'
]

const getFormattedData = (data) => ({
  minDeposit: {
    BRL: data.BRLMinDeposit
  },
  maxBonus: {
    BRL: data.BRLMaxBonus
  },
  percentage: {
    BRL: data.BRLPercentage
  },
  ...data
})
