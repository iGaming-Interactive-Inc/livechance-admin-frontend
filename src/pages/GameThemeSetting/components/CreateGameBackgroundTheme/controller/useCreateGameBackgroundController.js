import * as yup from 'yup'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { DEFAULT_GAME_ID, ROUTE_PATHS } from 'utils/constants/index'
import { createGameBackgroundTheme } from 'redux-thunk/thunk/gameTheme'

export const useCreateGameBackgroundController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createGameHeroThemeSchema = yup.object({
    backgroundImageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    backgroundAnimationFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['application/json']
          .includes(value.type))),
    loadingBarImageFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    loadingBarAnimationFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['application/json']
          .includes(value.type))),
    gameLogoFile: yup.mixed()
      .test('File Size', 'File Size Should be Less Than 2MB',
        (value) => !value || (value && value.size <= 2 * 1024 * 1024))
      .test('FILE_FORMAT', 'Uploaded file has unsupported format.',
        (value) => !value || (value && ['image/png', 'image/jpeg', 'image/jpg']
          .includes(value.type))),
    graphColor: yup
      .string()
      .label(t('graphColor')),
    blastColor: yup
      .string()
      .label(t('blastColor')),
    axisColor: yup
      .string()
      .label(t('axisColor')),
    isGraphEnable: yup
      .boolean()
      .label(t('isGraphEnable'))

  })

  const { handleSubmit, setFieldValue, values, handleChange, errors } = useFormik({
    initialValues: {
      backgroundImageFile: null,
      backgroundAnimationFile: null,
      loadingBarImageFile: null,
      loadingBarAnimationFile: null,
      gameLogoFile: null,
      graphColor: '#ffffff',
      blastColor: '#ff3333',
      axisColor: '#000000',
      isGraphEnable: false,
      active: false,
      gameId: DEFAULT_GAME_ID.CRASH
    },
    validationSchema: createGameHeroThemeSchema,
    onSubmit: async (formValues) => {
      const data = new FormData()
      data.append('active', formValues.active)
      data.append('gameId', formValues.gameId)

      data.append('backgroundImageFile', formValues.backgroundImageFile)
      data.append('backgroundAnimationFile', formValues.backgroundAnimationFile)

      data.append('loadingBarImageFile', formValues.loadingBarImageFile)
      data.append('loadingBarAnimationFile', formValues.loadingBarAnimationFile)

      data.append('gameLogoFile', formValues.gameLogoFile)

      data.append('graphColor', formValues.graphColor)
      data.append('blastColor', formValues.blastColor)
      data.append('axisColor', formValues.axisColor)
      data.append('isGraphEnable', formValues.isGraphEnable)
      dispatch(createGameBackgroundTheme({
        data,
        onSuccess: () => navigate(ROUTE_PATHS.gameThemeSettings)
      }))
    }
  })

  return {
    t,
    navigate,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors,
    loading
  }
}
