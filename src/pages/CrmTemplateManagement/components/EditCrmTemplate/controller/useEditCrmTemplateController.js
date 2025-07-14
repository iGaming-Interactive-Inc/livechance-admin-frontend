import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { sendMailForPreview, updateCrm } from 'redux-thunk/thunk/crmTemplate'

export const useEditCrmTemplateController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()

  const [email, setEmail] = useState('')
  const [showMailDialog, setShowMailDialog] = useState(false)
  const [sendMailLoading, setSendMailLoading] = useState(false)

  const [template, setTemplate] = useState('')
  const [requiredKeyData, setRequiredKeyData] = useState({})
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editCmsSchema = yup.object({
    category: yup
      .string()
      .label(t('category'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    subject: yup
      .string()
      .label(t('subject'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props))
    // scheduledAt: yup
    //   .string()
    //   .label(t('scheduledAt'))
  })

  useEffect(() => {
    if (state) {
      state.category && setFieldValue('category', state.category)
      state.subject && setFieldValue('subject', state.subject)
      // state.scheduledAt && setFieldValue('scheduledAt', state.scheduledAt)
      setTemplate(state.content)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      category: '',
      subject: ''
      // scheduledAt: null
    },
    validationSchema: editCmsSchema,
    onSubmit: async (formValues) => {
      dispatch(updateCrm({
        data: { id: state.id, ...formValues, content: template },
        onSuccess: () => navigate(ROUTE_PATHS.crmTemplate)
      }))
    }
  })

  const sendPreview = () => {
    const data = {
      content: template,
      email: email,
      subject: values.subject,
      testData: requiredKeyData
    }
    setSendMailLoading(true)
    dispatch(sendMailForPreview({
      data,
      onSuccess: () => {
        setEmail('')
        setShowMailDialog(false)
        setSendMailLoading(false)
      }
    }))
  }

  return {
    t,
    email,
    setEmail,
    showMailDialog,
    setShowMailDialog,
    sendMailLoading,
    handleSubmit,
    values,
    handleChange,
    errors,
    template,
    setTemplate,
    requiredKeyData,
    setRequiredKeyData,
    loading,
    sendPreview,
    navigate,
    state
  }
}
