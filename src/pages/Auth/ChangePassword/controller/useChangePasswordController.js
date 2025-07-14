import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'

export const useChangePasswordController = ({ updatePassword }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const changePasswordSchema = yup.object({
    currentPassword: yup
      .string()
      .label(t('currentPassword'))
      .min(8, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 8 }))
      .max(16, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 16 }))
      .required((props) => t('isRequired', props)),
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

  const formInitialvalues = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }

  const { handleSubmit, values, handleChange, errors, resetForm } = useFormik({
    initialValues: formInitialvalues,
    validationSchema: changePasswordSchema,
    onSubmit: async ({ currentPassword, newPassword }) => {
      dispatch(updatePassword({ oldPassword: currentPassword, newPassword, resetForm }))
    }
  })

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    t
  }
}
