import * as yup from 'yup'
import { v4 as uuidv4 } from 'uuid'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'
import { createBetterStackIntegration } from 'redux-thunk/thunk/betterStack.thunk'

export const useCreateBSIntegrationController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector(state => state.loader.submitButtonLoader)

  const createNewIntegrationSchema = yup.object({
    teamName: yup
      .string()
      .label(t('teamName'))
      .min(3, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 3 }))
      .max(20, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 20 }))
      .required((props) => t('isRequired', props)),
    pronounceable_name: yup
      .string()
      .label(t('pronounceableName'))
      .min(3, (props) => t('mustBeAtLastCharacters', { ...props, minNumber: 3 }))
      .max(20, (props) => t('cannotExceedCharacters', { ...props, maxNumber: 20 }))
      .required((props) => t('isRequired', props)),
    url: yup
      .string()
      .label(t('url')),
    monitor_type: yup
      .string()
      .label(t('monitorType'))
      .required((props) => t('isRequired', props)),
    check_frequency: yup
      .number()
      .label(t('checkFrequency'))
      .required((props) => t('isRequired', props)),
    email: yup
      .boolean()
      .label(t('email')),
    sms: yup
      .boolean()
      .label(t('sms')),
    call: yup
      .boolean()
      .label(t('call')),
    push: yup
      .boolean()
      .label(t('push'))
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      teamName: '',
      pronounceable_name: '',
      url: '',
      monitor_type: '',
      check_frequency: '',
      email: false,
      sms: false,
      call: false,
      push: false
    },
    validationSchema: createNewIntegrationSchema,
    onSubmit: async (formValues) => {
      dispatch(createBetterStackIntegration({
        data: { ...formValues },
        onSuccess: () => navigate(`${ROUTE_PATHS.listBSIntegration}`)
      }))
    }
  })

  const monitorTypeItems = [
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status'
    },
    {
      id: uuidv4(),
      label: t('expectedStatusCode'),
      value: 'expected_status_code'
    },
    {
      id: uuidv4(),
      label: t('keyword'),
      value: 'keyword'
    },
    {
      id: uuidv4(),
      label: t('keywordAbsence'),
      value: 'keyword_absence'
    },
    {
      id: uuidv4(),
      label: t('ping'),
      value: 'ping'
    },
    {
      id: uuidv4(),
      label: t('tcp'),
      value: 'tcp'
    },
    {
      id: uuidv4(),
      label: t('udp'),
      value: 'udp'
    },
    {
      id: uuidv4(),
      label: t('smtp'),
      value: 'smtp'
    },
    {
      id: uuidv4(),
      label: t('pop'),
      value: 'pop'
    },
    {
      id: uuidv4(),
      label: t('imap'),
      value: 'imap'
    },
    {
      id: uuidv4(),
      label: t('dns'),
      value: 'dns'
    },
    {
      id: uuidv4(),
      label: t('playwright'),
      value: 'playwright'
    }
  ]

  const checkFrequencyItems = [
    {
      id: uuidv4(),
      label: t('30'),
      value: 30
    },
    {
      id: uuidv4(),
      label: t('60'),
      value: 60
    },
    {
      id: uuidv4(),
      label: t('90'),
      value: 90
    },
    {
      id: uuidv4(),
      label: t('120'),
      value: 120
    }
  ]

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    loading,
    navigate,
    monitorTypeItems,
    checkFrequencyItems
  }
}
