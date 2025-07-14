import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { createRole } from 'redux-thunk/thunk/admin'
import { v4 as uuidv4 } from 'uuid'

export const useCreateRoleController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector((state) => state.loader.submitButtonLoader)

  const roleTypeFilterOption = [
    { id: uuidv4(), label: 'Platform role', value: 'Platform role' },
    { id: uuidv4(), label: 'SuperAdmin role', value: 'SuperAdmin role' },
    { id: uuidv4(), label: 'Admin role', value: 'Admin role' }
  ]

  const createAdminSchema = yup.object({
    name: yup
      .string()
      .label('name')
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required('Role name is required'),

    roleType: yup.string().label('roleType')
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      name: '',
      roleType: 'Platform role'
    },
    validationSchema: createAdminSchema,
    onSubmit: async (formValues) => {
      dispatch(
        createRole({
          data: { ...formValues },
          onSuccess: (roleId) =>
            navigate(`${ROUTE_PATHS.roles}/${roleId}/details`)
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
    roleTypeFilterOption
  }
}
