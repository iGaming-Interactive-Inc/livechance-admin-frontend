import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { startCase, camelCase } from 'lodash'
import { useDispatch, useSelector } from 'react-redux'
import { scheduleMailToUsers } from 'redux-thunk/thunk/crmTemplate'
import { USER_FILTER_FOR_MAIL } from 'utils/constants/index'

export const useScheduleMailController = (selectedCrm, closeScheduleMailDialog) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const loading = useSelector(state => state.loader.submitButtonLoader)

  const usersCategorySelectionOptions = Object.values(USER_FILTER_FOR_MAIL).map(
    userType => ({
      id: uuidv4(),
      label: startCase(camelCase(userType)),
      value: userType
    })
  )

  const scheduleMailSchema = yup.object({
    crmId: yup
      .string()
      .label(t('crmId'))
      .required((props) => t('isRequired', props)),
    userCategory: yup
      .string()
      .label(t('userCategory'))
      .required((props) => t('isRequired', props)),
    scheduledAt: yup
      .string()
      .label(t('scheduledAt'))
  })

  const { handleSubmit, values, touched, setFieldValue, handleChange, errors } = useFormik({
    initialValues: {
      crmId: selectedCrm.id,
      userCategory: '',
      scheduledAt: null
    },
    validationSchema: scheduleMailSchema,
    onSubmit: async (formValues) => {
      dispatch(scheduleMailToUsers({
        data: formValues,
        onSuccess: closeScheduleMailDialog
      }))
    }
  })

  const handleUserCategoryChange = (option) => {
    const selectedCategory = option || { label: '', value: '' }
    setFieldValue('userCategory', selectedCategory?.value)
  }

  return {
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    touched,
    loading,
    setFieldValue,
    usersCategorySelectionOptions,
    handleUserCategoryChange
  }
}
