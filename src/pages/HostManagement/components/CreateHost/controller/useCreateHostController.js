import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { createHost } from 'redux-thunk/thunk/hosts'

export const useCreateHostController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createHostSchema = yup.object({
    userName: yup
      .string()
      .label(t('username'))
      .min(3, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 3 }))
      .max(20, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 20 }))
      .matches(/^\S*$/, 'Space not allowed.')
      .required((props) => t('isRequired', props)),
    email: yup
      .string()
      .label(t('email'))
      .email(t('invalidEmailFormat'))
      .required((props) => t('isRequired', props)),
    password: yup
      .string()
      .label(t('password'))
      .min(8, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 8 }))
      .max(16, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 16 }))
      .required((props) => t('isRequired', props)),
    firstName: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('firstName')),
    lastName: yup
      .string()
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed'))
      .label(t('lastName')),
    phone: yup
      .string()
      .matches(/^[0-9]{10}/, 'Invalid mobile number')
      .label(t('Phone number'))
      .max(10),
    // dateOfBirth: yup
    //   .date()
    //   .label(t('dateOfBirth'))
    //   .required((props) => t('isRequired', props))
    //   .min('1969-01-01', (props) => t('mustBeAtGreaterThan1969')),
    active: yup
      .boolean()
      .label(t('active')),
    emailVerified: yup
      .boolean()
      .label(t('emailVerified'))
  })

  const { handleSubmit, values, setFieldValue, handleChange, errors } = useFormik({
    initialValues: {
      userName: '',
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phone: '',
      // dateOfBirth: new Date(),
      active: true,
      emailVerified: false
    },
    validationSchema: createHostSchema,
    onSubmit: async (formValues) => {
      console.log('✌️formValues --->', formValues)
      dispatch(createHost({
        data: { ...formValues, phone: String(formValues.phone) },
        onSuccess: (res) => navigate(`${ROUTE_PATHS.hosts}`)
      }))
    }
  })

  return {
    handleSubmit,
    values,
    setFieldValue,
    handleChange,
    errors,
    t,
    loading,
    navigate
  }
}
