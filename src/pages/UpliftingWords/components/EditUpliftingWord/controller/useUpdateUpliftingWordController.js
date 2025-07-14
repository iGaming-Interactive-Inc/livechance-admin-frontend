import * as yup from 'yup'
import { useFormik } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllUpliftingWords, updateUpliftingWordDetail } from 'redux-thunk/thunk/upliftingWords'

const patternTwoDigisAfterDecimal = /^\d+(\.\d{0,2})?$/

export const useUpdateUpliftingWordController = (selectedWord, closeEditWordDetailDialog) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const loading = useSelector(state => state.loader.submitButtonLoader)

  const editWordDetailSchema = yup.object({
    word: yup
      .string()
      .label(t('word'))
      .required((props) => t('isRequired', props)),
    multipliers: yup
      .string()
      .label(t('multipliers'))
      .test(
        'is-number-greater-than-1',
        'Minimum number should be more than 1.',
        (val) => val !== undefined ? val > 1 : true
      )
      .test(
        'is-decimal',
        'Only two digit after decimal allowed.',
        (val) => val !== undefined ? patternTwoDigisAfterDecimal.test(val) : true
      )
      .required((props) => t('isRequired', props))
  })

  const { handleSubmit, values, handleChange, errors } = useFormik({
    initialValues: {
      word: selectedWord.word,
      multipliers: selectedWord.multipliers
    },
    validationSchema: editWordDetailSchema,
    onSubmit: async (formValues) => {
      dispatch(updateUpliftingWordDetail({
        data: formValues,
        onSuccess: () => {
          closeEditWordDetailDialog()
          dispatch(fetchAllUpliftingWords())
        }
      }))
    }
  })

  return {
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading
  }
}
