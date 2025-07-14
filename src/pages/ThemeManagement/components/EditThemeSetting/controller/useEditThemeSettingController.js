import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateTheme } from 'redux-thunk/thunk/themes'

export const useEditThemeSettingController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editThemeSchema = yup.object({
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

  const { handleSubmit, setFieldValue, values, handleChange, errors } = useFormik({
    initialValues: {
      id: state.id,
      themeName: state.themeName,
      backgroundColor: state.backgroundColor,
      headerFont: state.headerFont,
      headerFontColor: state.headerFontColor,
      contentFont: state.contentFont,
      contentFontColor: state.contentFontColor,
      buttonFont: state.buttonFont,
      buttonFontColor: state.buttonFontColor,
      buttonBackgroundColor: state.buttonBackgroundColor,
      buttonBackgroundHoverColor: state.buttonBackgroundHoverColor,
      borderColor: state.borderColor
    },
    validationSchema: editThemeSchema,
    onSubmit: async (data) => {
      dispatch(updateTheme({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.themeSettings)
      }))
    }
  })

  return {
    t,
    state,
    navigate,
    loading,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors
  }
}
