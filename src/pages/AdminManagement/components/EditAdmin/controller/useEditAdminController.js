import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PERMISSIONS, ROUTE_PATHS } from 'utils/constants/index'
import { fetchAllPermissions, updateAdmin } from 'redux-thunk/thunk/admin'

export const useEditAdminController = () => {
  const [permissionObject, setPermissionObject] = useState({})
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector((state) => state.loader.submitButtonLoader)
  const allPermissions = useSelector((state) => state.admins.allPermissions)

  useEffect(() => {
    dispatch(fetchAllPermissions())
  }, [])

  useEffect(() => {
    if (allPermissions) {
      setPermissionObject(allPermissions)
    }
  }, [allPermissions])

  const createAdminSchema = yup.object({
    firstName: yup
      .string()
      .label(t('firstName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    userName: yup
      .string()
      .label('userName')
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required('User Name is required'),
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

    active: yup.boolean().label(t('Active'))
    // twoFactorEnabled: yup
    //   .boolean()
    //   .label(t('Email verified'))
  })

  useEffect(() => {
    if (state) {
      state.firstName && setFieldValue('firstName', state.firstName)
      state.lastName && setFieldValue('lastName', state.lastName)
      state.userName && setFieldValue('userName', state.userName)
      state.phone && setFieldValue('phone', state.phone)
      setFieldValue('active', state.active)
      // setFieldValue('twoFactorEnabled', state.twoFactorEnabled)
      setTimeout(() => {
        validateForm()
      }, 500)
    }
    // eslint-disable-next-line
  }, [state]);

  const handleResetPermission = () => {
    dispatch(
      updateAdmin({
        data: {
          id: state.id,
          userName: state.userName,
          firstName: state.firstName,
          lastName: state.lastName,
          phone: state.phone,
          active: state.active,
          permission: {}
        },
        onSuccess: () => navigate(`${ROUTE_PATHS.admins}/${state.id}/details`)
        // navigate(ROUTE_PATHS.admins),
      })
    )
  }

  const {
    handleSubmit,
    values,
    setFieldValue,
    handleChange,
    validateForm,
    errors
  } = useFormik({
    initialValues: {
      id: state.id,
      userName: '',
      firstName: '',
      lastName: '',
      phone: '',
      active: false,
      permission: { ...state.role.permission }
      // twoFactorEnabled: false
    },
    validationSchema: createAdminSchema,
    onSubmit: async (formValues) => {
      let filteredPermission = {}
      for (const key in formValues.permission) {
        if (
          formValues.permission[key].sort().toString() !==
          state.role.permission[key].sort().toString()
        ) {
          if (formValues.permission[key].includes(PERMISSIONS.READ)) {
            filteredPermission = {
              ...filteredPermission,
              [key]: formValues.permission[key]
            }
          } else {
            filteredPermission = {
              ...filteredPermission,
              [key]: []
            }
          }
        }
      }
      dispatch(
        updateAdmin({
          data: {
            id: state.id,
            ...formValues,
            phone: formValues.phone.toString(),
            permission: { ...state.permission, ...filteredPermission }
          },
          onSuccess: () =>
            navigate(`${ROUTE_PATHS.admins}/${state.id}/details`)
        })
      )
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
    permissionObject,
    handleResetPermission
  }
}
