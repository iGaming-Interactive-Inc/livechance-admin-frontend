import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { createSponsor } from 'redux-thunk/thunk/sponsor'

export const useCreateSponsorController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createSponsorSchema = yup.object({
    name: yup
      .string()
      .label(t('name'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .required((props) => t('isRequired', props)),
    redirectUrl: yup
      .string()
      .url()
      .label(t('redirectUrl'))
      .required((props) => t('isRequired', props)),
    file: yup.mixed().required('A file is required')
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    enabled: yup
      .boolean()
      .label(t('enabled'))
  })

  const { handleSubmit, values, handleChange, setFieldValue, errors } = useFormik({
    initialValues: {
      name: '',
      redirectUrl: '',
      file: '',
      enabled: true
    },
    validationSchema: createSponsorSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      data.append('file', formValues.file)
      data.append('name', formValues.name)
      data.append('redirectUrl', formValues.redirectUrl)
      data.append('enabled', formValues.enabled)
      dispatch(createSponsor({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.sponsors)
      }))
    }
  })

  return {
    handleSubmit,
    values,
    handleChange,
    setFieldValue,
    errors,
    t,
    loading,
    navigate
  }
}
