import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserInformation } from 'redux-thunk/thunk/user'
import { updateAdmin } from 'redux-thunk/thunk/admin'

export const useProfileController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { adminUserDetails } = useSelector(state => state.auth)
  const loading = useSelector(state => state.loader.submitButtonLoader)
  const [edit, setEdit] = useState(false)

  const handleToggleEdit = () => {
    setEdit((prev) => !prev)
  }

  useEffect(() => {
    dispatch(fetchUserInformation())
    // eslint-disable-next-line
  }, []);

  const onUpdateSuccess = () => {
    dispatch(fetchUserInformation())
    setEdit(false)
  }

  const profileSchema = yup.object({
    email: yup
      .string()
      .label(t('email'))
      .email(t('invalidEmailFormat'))
      .required((props) => t('isRequired', props)),
    firstName: yup
      .string()
      .label(t('firstName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .min(4, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 4 }))
      .max(32, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 32 }))
      .required((props) => t('isRequired', props)),
    lastName: yup
      .string()
      .label(t('lastName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .min(4, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 4 }))
      .max(32, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 32 }))
      .required((props) => t('isRequired', props))
  })

  const { handleSubmit, values, handleChange, errors, setFieldValue } =
    useFormik({
      initialValues: {
        email: '',
        firstName: '',
        lastName: ''
      },
      validationSchema: profileSchema,
      onSubmit: async ({ email, firstName, lastName }) => {
        dispatch(updateAdmin({
          data: {
            email,
            firstName,
            lastName,
            id: adminUserDetails?.id
          },
          onSuccess: onUpdateSuccess
        }))
      }
    })

  useEffect(() => {
    if (adminUserDetails) {
      setTimeout(() => setFieldValue('email', adminUserDetails.email))
      setTimeout(() => setFieldValue('firstName', adminUserDetails.firstName))
      setTimeout(() => setFieldValue('lastName', adminUserDetails.lastName))
    }
    // eslint-disable-next-line
  }, [adminUserDetails]);

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    edit,
    handleToggleEdit,
    adminUserDetails,
    loading
  }
}
