import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { createPlayer } from 'redux-thunk/thunk/players'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS, USER_TYPES } from 'utils/constants/index'

export const useCreateInfluencerController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createPlayerSchema = yup.object({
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
    password: yup
      .string()
      .label(t('password'))
      .min(8, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 8 }))
      .max(16, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 16 }))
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

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      userName: '',
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phone: '',
      active: true,
      emailVerified: false,
      userType: USER_TYPES.INFLUENCER

    },
    validationSchema: createPlayerSchema,
    onSubmit: async (formValues) => {
      dispatch(createPlayer({
        data: { ...formValues, phone: String(formValues.phone) },
        onSuccess: (userId) => navigate(`${ROUTE_PATHS.influencers}/${userId}/details`)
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
    navigate
  }
}
