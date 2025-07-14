import * as yup from 'yup'
import { useFormik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { fetchCmsDetails, updateCms } from 'redux-thunk/thunk/cms'

export const useEditCmsController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { cmsId } = useParams()
  const dispatch = useDispatch()
  const { cmsDetail } = useSelector(state => state.cms)

  const [template, setTemplate] = useState('')
  const [requiredKeyData, setRequiredKeyData] = useState({})
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editCmsSchema = yup.object({
    title: yup
      .string()
      .label(t('title'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    slug: yup
      .string()
      .label(t('slug'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    active: yup
      .boolean()
      .label(t('active'))
  })

  useEffect(() => {
    dispatch(fetchCmsDetails(cmsId))
  }, [])

  useEffect(() => {
    if (cmsDetail) {
      cmsDetail.title && setFieldValue('title', cmsDetail.title)
      cmsDetail.slug && setFieldValue('slug', cmsDetail.slug)
      setTemplate(cmsDetail.content)
      setFieldValue('active', cmsDetail.active)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [cmsDetail])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      title: '',
      slug: '',
      active: true
    },
    validationSchema: editCmsSchema,
    onSubmit: async (formValues) => {
      dispatch(updateCms({
        data: { cmsId: cmsDetail.id, ...formValues, content: template },
        onSuccess: () => navigate(ROUTE_PATHS.cms)
      }))
    }
  })

  return {
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    template,
    setTemplate,
    requiredKeyData,
    setRequiredKeyData,
    loading,
    navigate,
    cmsId
  }
}
