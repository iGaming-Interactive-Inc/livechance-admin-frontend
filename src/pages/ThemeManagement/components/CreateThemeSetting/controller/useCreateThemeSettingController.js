import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FONT_LIST, ROUTE_PATHS } from 'utils/constants/index'
import { createTheme } from 'redux-thunk/thunk/themes'

export const useCreateThemeSettingController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createThemeSchema = yup.object({
    themeName: yup
      .string()
      .label(t('themeName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    backgroundColor: yup
      .string()
      .label(t('backgroundColor'))
      .required((props) => t('isRequired', props)),
    headerFont: yup
      .string()
      .label(t('headerFont'))
      .required((props) => t('isRequired', props)),
    headerFontColor: yup
      .string()
      .label(t('headerFontColor'))
      .required((props) => t('isRequired', props)),
    contentFont: yup
      .string()
      .label(t('contentFont'))
      .required((props) => t('isRequired', props)),
    contentFontColor: yup
      .string()
      .label(t('contentFontColor'))
      .required((props) => t('isRequired', props)),
    buttonFont: yup
      .string()
      .label(t('buttonFont'))
      .required((props) => t('isRequired', props)),
    buttonFontColor: yup
      .string()
      .label(t('buttonFontColor'))
      .required((props) => t('isRequired', props)),
    buttonBackgroundColor: yup
      .string()
      .label(t('buttonBackgroundColor'))
      .required((props) => t('isRequired', props)),
    buttonBackgroundHoverColor: yup
      .string()
      .label(t('buttonBackgroundHoverColor'))
      .required((props) => t('isRequired', props)),
    borderColor: yup
      .string()
      .label(t('borderColor'))
      .required((props) => t('isRequired', props))
  })

  const { handleSubmit, values, handleChange, setFieldValue, errors } = useFormik({
    initialValues: {
      themeName: '',
      backgroundColor: '#000000',
      headerFont: FONT_LIST[0],
      headerFontColor: '#ffffff',
      contentFont: FONT_LIST[0],
      contentFontColor: '#ffffff',
      buttonFont: FONT_LIST[0],
      buttonFontColor: '#ffffff',
      buttonBackgroundColor: '#000000',
      buttonBackgroundHoverColor: '#000000',
      borderColor: '#0000e8'
    },
    validationSchema: createThemeSchema,
    onSubmit: async (data) => {
      dispatch(createTheme({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.themeSettings)
      }))
    }
  })

  return {
    t,
    navigate,
    loading,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors
  }
}
