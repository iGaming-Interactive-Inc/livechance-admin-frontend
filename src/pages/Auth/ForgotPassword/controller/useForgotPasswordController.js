import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { forgotPassword } from 'redux-thunk/thunk/admin'

export const useForgotPasswordController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.loader.submitButtonLoader)

  const forgotPasswordSchema = yup.object({
    email: yup
      .string()
      .label(t('email'))
      .email(t('invalidEmailFormat'))
      .required((props) => t('isRequired', props))
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: { email: '' },
    validationSchema: forgotPasswordSchema,
    onSubmit: async ({ email }) => {
      dispatch(forgotPassword(email))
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
