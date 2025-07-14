import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { updateAnnouncement } from 'redux-thunk/thunk/announcement'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useEditAnnouncementController = () => {
  const { state } = useLocation()
  const initialData = {
    title: '',
    description: '',
    status: true,
    isPinned: true,
    id: state?.id ? Number(state?.id) : null
  }
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading = useSelector((state) => state.loader.submitButtonLoader)
  const [values, setValues] = useState(initialData)
  const [errors, setErrors] = useState({
    title: '',
    description: ''
  })

  useEffect(() => {
    if (state) {
      if (state.title) {
        setValues((prevValues) => ({ ...prevValues, title: state.title }))
      }
      if (state.description) {
        setValues((prevValues) => ({ ...prevValues, description: state.description }))
      }
      if (typeof state.status === 'boolean') {
        setValues((prevValues) => ({ ...prevValues, status: state.status }))
      }
      if (typeof state.isPinned === 'boolean') {
        setValues((prevValues) => ({ ...prevValues, isPinned: state.isPinned }))
      }
    }
  }, [state])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }))
    setValues((prevValues) => ({
      ...prevValues,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async () => {
    if (!values.title) {
      setErrors({ ...errors, title: t('Title is required.') })
      return
    }
    if (!values.description) {
      setErrors({ ...errors, description: t('Description is required.') })
      return
    }
    setErrors({ title: '', description: '' })
    try {
      dispatch(
        updateAnnouncement({
          data: values,
          onSuccess: () => {
            navigate(ROUTE_PATHS.announcements)
          }
        })
      )
    } catch (error) {
      console.log(error)
    }
  }

  return {
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    loading,
    navigate,
    state
  }
}
