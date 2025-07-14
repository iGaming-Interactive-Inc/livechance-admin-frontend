import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS } from 'utils/constants/index'
import { updateBanner } from 'redux-thunk/thunk/banner'

const bannerTypes = [{
  id: 1,
  name: 'Image'
}, {
  id: 2,
  name: 'GIF'
}]

export const useEditBannerController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editBannerSchema = yup.object({
    name: yup
      .string()
      .label(t('name'))
      .required((props) => t('isRequired', props)),
    bannerType: yup
      .string()
      .label(t('bannerType')),
    redirectUrl: yup
      .string()
      .url()
      .label(t('redirectUrl'))
      .required((props) => t('isRequired', props)),
    file: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    mobileFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    enabled: yup
      .boolean()
      .label(t('enabled'))
  })

  useEffect(() => {
    if (state) {
      state.name && setFieldValue('name', state.name)
      state.bannerType && setFieldValue('bannerType', state.bannerType)
      state.redirectUrl && setFieldValue('redirectUrl', state.redirectUrl)
      // state.imageUrl && setFieldValue('file', state.imageUrl)
      setFieldValue('enabled', state.enabled)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, setFieldValue, values, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      name: '',
      redirectUrl: '',
      bannerType: '',
      file: null,
      enabled: true
    },
    validationSchema: editBannerSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      data.append('id', state.id)
      data.append('name', formValues.name)
      data.append('bannerType', formValues.bannerType)
      data.append('redirectUrl', formValues.redirectUrl)
      data.append('enabled', formValues.enabled)
      formValues.file && data.append('imageFile', formValues.file)
      formValues.mobileFile && data.append('mobileImageFile', formValues.mobileFile)

      dispatch(updateBanner({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.banners)
      }))
    }
  })

  return {
    navigate,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors,
    t,
    state,
    loading,
    bannerTypes
  }
}
