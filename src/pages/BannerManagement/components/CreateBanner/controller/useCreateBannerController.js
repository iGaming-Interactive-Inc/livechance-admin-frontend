import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { createBanner } from 'redux-thunk/thunk/banner'
const bannerTypes = [{
  id: 1,
  name: 'Image'
}, {
  id: 2,
  name: 'GIF'
}]
export const useCreateBannerController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createBannerSchema = yup.object({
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
    file: yup.mixed().required('A file is required')
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    enabled: yup
      .boolean()
      .label(t('enabled')),
    mobileFile: yup.mixed().required('A file is required')
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type)))
    // isMobile: yup
    //   .boolean()
    //   .label(t('enabled'))
  })

  const { handleSubmit, values, handleChange, setFieldValue, errors } = useFormik({
    initialValues: {
      name: '',
      bannerType: bannerTypes[0].name,
      redirectUrl: '',
      file: '',
      enabled: true,
      // isMobile: false,
      mobileImageFile: ''
    },
    validationSchema: createBannerSchema,
    onSubmit: async (formValues) => {
      console.log('formValues', formValues)
      const data = new FormData()
      data.append('imageFile', formValues.file)
      data.append('name', formValues.name)
      data.append('bannerType', formValues.bannerType)
      data.append('redirectUrl', formValues.redirectUrl)
      data.append('enabled', formValues.enabled)
      // data.append('isMobile', formValues.isMobile)
      data.append('mobileImageFile', formValues.mobileFile)

      dispatch(createBanner({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.banners)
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
    navigate,
    bannerTypes
  }
}
