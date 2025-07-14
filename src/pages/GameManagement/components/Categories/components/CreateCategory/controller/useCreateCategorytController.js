import { useState } from 'react'
import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createCategory } from 'redux-thunk/thunk/gameSetting'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useCreateCategoryController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [newAsset, setNewAsset] = useState(null)
  const [fileError, setFileError] = useState(null)
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createPlayerSchema = yup.object({
    gameCategory: yup
      .string()
      .label(t('gameCategory'))
      .min(2, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 2 }))
      .max(20, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 20 }))
      .required((props) => t('isRequired', props)),
    type: yup
      .string()
      .label('Category Type')
      .min(2, (props) => t('mustbeAtleastCharacters', { ...props, minNumber: 2 }))
      .max(20, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 20 }))
      .required((props) => t('isRequired', props)),
    status: yup
      .boolean()
      .label(t('active')),
    isVisible: yup
      .boolean()
      .label(t('isVisible'))
  })

  const fileValidation = () => {
    const fileInput = document.getElementById('asset-upload-file')
    const filePath = fileInput.value
    const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.gif|\.webp)$/i
    setNewAsset(fileInput.files[0])
    setFileError(null)

    if (!allowedExtensions.exec(filePath)) {
      setFileError(t('Only Image file format allowed.'))
    }
  }

  const uploadNewAsset = (formValues) => {
    console.log('formValues', formValues, newAsset)

    const data = new FormData()
    data.append('imageFile', newAsset)
    data.append('gameCategory', formValues.gameCategory)
    data.append('type', formValues.type)
    data.append('status', formValues.status)
    data.append('isVisible', formValues.isVisible)
    console.log('data123', data)

    return data
  }

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      gameCategory: '',
      type: '',
      status: true,
      isVisible: false
    },
    validationSchema: createPlayerSchema,
    onSubmit: async (formValues) => {
      const data = uploadNewAsset(formValues)
      console.log('data', data)

      dispatch(createCategory({
        data,
        onSuccess: (userId) => {
          setNewAsset(null)
          navigate(ROUTE_PATHS.gameCategories)
        }
      }))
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
    fileError,
    fileValidation,
    newAsset
  }
}
