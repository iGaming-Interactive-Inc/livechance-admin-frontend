import * as yup from 'yup'
import { useFormik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword } from 'redux-thunk/thunk/admin'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useResetPasswordController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { adminId, token } = useParams()
  const { loading } = useSelector(state => state.loader.submitButtonLoader)

  const forgotPasswordSchema = yup.object({
    newPassword: yup
      .string()
      .label(t('newPassword'))
      .min(8, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 8 }))
      .max(16, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 16 }))
      .required((props) => t('isRequired', props)),
    confirmPassword: yup
      .string()
      .label(t('confirmPassword'))
      .min(8, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 8 }))
      .max(16, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 16 }))
      .required((props) => t('isRequired', props))
      .oneOf([yup.ref('newPassword'), null], t('passwordsMustMatch'))
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: { newPassword: '', confirmPassword: '' },
    validationSchema: forgotPasswordSchema,
    onSubmit: async ({ newPassword }) => {
      dispatch(resetPassword({
        token,
        adminId,
        password: newPassword,
        onSuccessRedirect: () => navigate(ROUTE_PATHS.login)
      }))
    }
  })

  return {
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading
  }
}
