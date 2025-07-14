import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PERMISSIONS, ROUTE_PATHS } from 'utils/constants/index'
import { fetchAllPermissions, updateRole } from 'redux-thunk/thunk/admin'
import { v4 as uuidv4 } from 'uuid'

const roleTypeFilterOption = [
  { id: uuidv4(), label: 'Platform role', value: 'Platform role' },
  { id: uuidv4(), label: 'SuperAdmin role', value: 'SuperAdmin role' },
  { id: uuidv4(), label: 'Admin role', value: 'Admin role' }
]

export const useEditRoleController = () => {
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

  const editRoleSchema = yup.object({
    name: yup
      .string()
      .label('name')
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required('Role name is required'),
    roleType: yup.string().required('Role Type is required')
  })

  useEffect(() => {
    if (state) {
      state.name && setFieldValue('name', state.name)
      state.roleType && setFieldValue('roleType', state.roleType)
      setTimeout(() => {
        validateForm()
      }, 500)
    }
    // eslint-disable-next-line
  }, [state]);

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
      name: '',
      roleType: '',
      permission: { ...state.permission }
    },
    validationSchema: editRoleSchema,
    onSubmit: async (formValues) => {
      let filteredPermissions = {}
      for (const key in formValues.permission) {
        if (!formValues.permission[key].includes(PERMISSIONS.READ)) {
          filteredPermissions = { ...filteredPermissions, [key]: [] }
        } else {
          filteredPermissions = {
            ...filteredPermissions,
            [key]: formValues.permission[key]
          }
        }
      }
      dispatch(
        updateRole({
          data: {
            ...formValues,
            permission: filteredPermissions
          },
          onSuccess: () => navigate(`${ROUTE_PATHS.roles}/${state.id}/details`)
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
    roleTypeFilterOption,
    permissionObject
  }
}

// permission: {
//   ...Object.keys(formValues.permission).map((key) => {
//     if (!formValues.permission[key].includes(PERMISSIONS.READ)) {
//       return { [key]: [] };
//     }
//     return { [key]: formValues.permission[key] };
//   }),
// },
