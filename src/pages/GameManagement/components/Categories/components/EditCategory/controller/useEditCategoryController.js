import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateCategory } from 'redux-thunk/thunk/gameSetting'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useEditCategoryController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)
  const [newAsset, setNewAsset] = useState(null)
  const [fileError, setFileError] = useState(null)

  const editPlayerSchema = yup.object({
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
      .label(t('Active')),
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
    const data = new FormData()
    if (newAsset) {
      data.append('imageFile', newAsset)
    }
    data.append('gameCategory', formValues.gameCategory)
    data.append('type', formValues.type)
    data.append('status', formValues.status)
    data.append('isVisible', formValues.isVisible)
    data.append('categoryId', state.id)
    return data
  }

  useEffect(() => {
    if (state) {
      state.gameCategory && setFieldValue('gameCategory', state.gameCategory)
      state.type && setFieldValue('type', state.type)
      setFieldValue('status', state.status)
      setFieldValue('isVisible', state.isVisible)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } =
   useFormik({
     initialValues: {
       gameCatagory: '',
       type: '',
       status: false,
       isVisible: false
     },
     validationSchema: editPlayerSchema,
     onSubmit: async (formValues) => {
       const data = uploadNewAsset(formValues)
       dispatch(updateCategory({
         data,
         onSuccess: () => navigate(ROUTE_PATHS.gameCategories)
       }))
     }
   })

  return {
    navigate,
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    state,
    loading,
    setFieldValue,
    fileError,
    fileValidation
  }
}
