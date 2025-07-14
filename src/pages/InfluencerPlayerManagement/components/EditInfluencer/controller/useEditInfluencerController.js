import * as yup from 'yup'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updatePlayer } from 'redux-thunk/thunk/players'
import { ROUTE_PATHS, USER_TYPES } from 'utils/constants/index'

export const useEditInfluencerController = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editPlayerSchema = yup.object({
    userName: yup
      .string()
      .label(t('username'))
      .matches(/^\S*$/, 'Space not allowed.')
      .required((props) => t('isRequired', props)),
    email: yup
      .string()
      .label(t('email'))
      .email(t('invalidEmailFormat'))
      .required((props) => t('isRequired', props)),
    firstName: yup
      .string()
      .label(t('firstName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed')),
    lastName: yup
      .string()
      .label(t('lastName'))
      .matches(/^\S+/, t('leadingSpaceNotAllowed'))
      .matches(/\S+$/, t('trailingSpaceNotAllowed')),
    phone: yup
      .string()
      .label(t('Phone number')),
    active: yup
      .boolean()
      .label(t('Active')),
    emailVerified: yup
      .boolean()
      .label(t('Email verified'))
  })

  useEffect(() => {
    if (state) {
      state.firstName && setFieldValue('firstName', state.firstName)
      state.lastName && setFieldValue('lastName', state.lastName)
      state.email && setFieldValue('email', state.email)
      state.userName && setFieldValue('userName', state.userName)
      state.email && setFieldValue('email', state.email)
      state.phone && setFieldValue('phone', state.phone)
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
      active: false,
      emailVerified: false,
      userType: USER_TYPES.INFLUENCER
    },
    validationSchema: editPlayerSchema,
    onSubmit: async (formValues) => {
      dispatch(updatePlayer({
        payload: { id: state.id, ...formValues },
        onSuccess: () => navigate(`${ROUTE_PATHS.influencers}/${state.id}/details`)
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
