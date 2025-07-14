import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { DEFAULT_GAME_ID, ROUTE_PATHS } from 'utils/constants/index'
import { updateGameHeroTheme } from 'redux-thunk/thunk/gameTheme'

export const useEditGameHeroThemeController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editGameHeroThemeSchema = yup.object({
    heroImageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    heroAnimationFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['application/json']
          .includes(value.type))),
    heroBlastImageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    heroBlastAnimationFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['application/json']
          .includes(value.type))),
    heroLoadingImageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    heroLoadingAnimationFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['application/json']
          .includes(value.type))),
    heroFlyingImageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    heroFlyingAnimationFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['application/json']
          .includes(value.type)))
  })

  const { handleSubmit, setFieldValue, values, handleChange, errors } = useFormik({
    initialValues: {
      gameId: DEFAULT_GAME_ID.CRASH,
      heroImageFile: null,
      heroAnimationFile: null,
      heroBlastImageFile: null,
      heroBlastAnimationFile: null,
      heroLoadingImageFile: null,
      heroLoadingAnimationFile: null,
      heroFlyingImageFile: null,
      heroFlyingAnimationFile: null,
      active: false
    },
    validationSchema: editGameHeroThemeSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      data.append('gameThemeHeroSettingId', state.id)
      data.append('active', state.active)
      data.append('gameId', formValues.gameId)

      data.append('heroImageFile', formValues.heroImageFile)
      data.append('heroAnimationFile', formValues.heroAnimationFile)

      data.append('heroBlastImageFile', formValues.heroBlastImageFile)
      data.append('heroBlastAnimationFile', formValues.heroBlastAnimationFile)

      data.append('heroLoadingImageFile', formValues.heroLoadingImageFile)
      data.append('heroLoadingAnimationFile', formValues.heroLoadingAnimationFile)

      data.append('heroFlyingImageFile', formValues.heroFlyingImageFile)
      data.append('heroFlyingAnimationFile', formValues.heroFlyingAnimationFile)

      dispatch(updateGameHeroTheme({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.gameThemeSettings)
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
    loading
  }
}
