import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { useState } from 'react'
import { createCms } from 'redux-thunk/thunk/cms'

export const useCreateCmsController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const [template, setTemplate] = useState('')
  const [requiredKeyData, setRequiredKeyData] = useState({})

  const createCmsSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    slug: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('slug'))
      .required((props) => t('isRequired', props)),
    active: yup
      .boolean()
      .label(t('active'))
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      title: '',
      slug: '',
      active: true
    },
    validationSchema: createCmsSchema,
    onSubmit: async (formValues) => {
      dispatch(createCms({
        data: { ...formValues, content: template },
        onSuccess: () => navigate(ROUTE_PATHS.cms)
      }))
    }
  })

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    template,
    setTemplate,
    requiredKeyData,
    setRequiredKeyData,
    t,
    loading,
    navigate
  }
}
