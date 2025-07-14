import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
// import { updatePlayer } from 'redux-thunk/thunk/players'
// import { ROUTE_PATHS } from 'utils/constants/index'
import { updateHost } from 'redux-thunk/thunk/hosts'

export const useEditHostController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editPlayerSchema = yup.object({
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
    // password: yup
    //   .string()
    //   .label(t('password'))
    //   .min(8, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 8 }))
    //   .max(16, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 16 }))
    //   .required((props) => t('isRequired', props)),
    // dateOfBirth: yup
    //   .date()
    //   .label(t('dateOfBirth'))
    //   .required((props) => t('isRequired', props))
    //   .min('1969-01-01', (props) => t('mustBeAtGreaterThan1969')),
    active: yup
      .boolean()
      .label(t('Active')),
    emailVerified: yup
      .boolean()
      .label(t('emailVerified'))
  })

  useEffect(() => {
    if (state) {
      state.firstName && setFieldValue('firstName', state.firstName)
      state.lastName && setFieldValue('lastName', state.lastName)
      state.email && setFieldValue('email', state.email)
      state.userName && setFieldValue('userName', state.userName)
      state.phone && setFieldValue('phone', state.phone)
      // state.dateOfBirth && setFieldValue('dateOfBirth', state.dateOfBirth)
      setFieldValue('active', state.active)
      setFieldValue('emailVerified', state.emailVerified)
      setTimeout(() => { validateForm() }, 500)
    }
    // eslint-disable-next-line
  }, [state])

  const { handleSubmit, values, setFieldValue, handleChange, validateForm, errors } = useFormik({
    initialValues: {
      userName: '',
      email: '',
      firstName: '',
      lastName: '',
      phone: '',
      // dateOfBirth: new Date(),
      active: false,
      emailVerified: false
    },
    validationSchema: editPlayerSchema,
    onSubmit: async (formValues) => {
      dispatch(updateHost({
        payload: { id: state.id, ...formValues, phone: String(formValues.phone) },
        onSuccess: () => navigate(`/host/${state.id}/details`)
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
    setFieldValue
  }
}
