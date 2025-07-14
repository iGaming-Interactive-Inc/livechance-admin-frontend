import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { createAdmin, fetchAllRoles } from 'redux-thunk/thunk/admin'
import { useEffect, useState } from 'react'

export const useCreateAdminController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [roles, setRoles] = useState([])
  const loading = useSelector((state) => state.loader.submitButtonLoader)
  const { allRoles } = useSelector((state) => state.admins)

  useEffect(() => {
    if (allRoles) {
      setRoles(allRoles.rows)
    }
  }, [allRoles])

  useEffect(() => {
    dispatch(fetchAllRoles())
  }, [])
  // const phoneRegExp =
  //   /^(\+?\d{0,4})?\s?-?\s?(\(?\d{3}\)?)\s?-?\s?(\(?\d{3}\)?)\s?-?\s?(\(?\d{4}\)?)?$/

  const createAdminSchema = yup.object({
    email: yup
      .string()
      .label(t('email'))
      .email(t('invalidEmailFormat'))
      .required((props) => t('isRequired', props)),
    password: yup
      .string()
      .label(t('password'))
      .min(8, (props) =>
        t('mustBeAtLastCharacters', { ...props, minNumber: 8 })
      )
      .max(16, (props) =>
        t('cannotExceedCharacters', { ...props, maxNumber: 16 })
      )
      .required((props) => t('isRequired', props)),
    firstName: yup
      .string()
      .label(t('firstName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    userName: yup
      .string()
      .label(t('username'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    lastName: yup
      .string()
      .label(t('lastName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    phone: yup
      .string()
      .matches(/^[0-9]{10}/, 'Invalid mobile number')
      .label(t('Phone number'))
      .max(10),
    active: yup.boolean().label(t('Active')),
    adminRoleId: yup
      .string()
      .label('Admin role id')
      .required('Admin role id is required')
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      email: '',
      password: '',
      firstName: '',
      userName: '',
      lastName: '',
      phone: '',
      active: true,
      adminRoleId: '1'
    },
    validationSchema: createAdminSchema,
    onSubmit: async (formValues) => {
      dispatch(
        createAdmin({
          data: { ...formValues, phone: String(formValues.phone) },
          onSuccess: (adminId) =>
            navigate(`${ROUTE_PATHS.admins}/${adminId}/details`)
        })
      )
    }
  })

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    loading,
    navigate,
    roles
  }
}
