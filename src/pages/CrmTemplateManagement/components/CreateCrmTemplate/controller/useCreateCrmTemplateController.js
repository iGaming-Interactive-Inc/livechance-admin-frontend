import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { useState } from 'react'
import { createCrm } from 'redux-thunk/thunk/crmTemplate'

export const useCreateCrmTemplateController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const [template, setTemplate] = useState('')
  const [requiredKeyData, setRequiredKeyData] = useState({})

  const createCrmSchema = yup.object({
    category: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('category'))
      .required((props) => t('isRequired', props)),
    subject: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('subject'))
      .required((props) => t('isRequired', props))
    // scheduledAt: yup
    //   .string()
    //   .label(t('scheduledAt'))
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      category: '',
      subject: ''
      // scheduledAt: null
    },
    validationSchema: createCrmSchema,
    onSubmit: async (formValues) => {
      dispatch(createCrm({
        data: { ...formValues, content: template },
        onSuccess: () => navigate(ROUTE_PATHS.crmTemplate)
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
