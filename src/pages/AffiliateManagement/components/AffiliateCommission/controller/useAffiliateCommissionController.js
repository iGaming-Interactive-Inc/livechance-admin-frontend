import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import * as yup from 'yup'
import { useFormik } from 'formik'
import { updateAffiliateCommission } from 'redux-thunk/thunk/affiliates'
import { ROUTE_PATHS } from 'utils/constants/index'

export const useAffiliateCommissionController = () => {
  const { t } = useTranslation()
  const { state } = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const buttonLoading = useSelector(state => state.loader.submitButtonLoader)

  const createCommissionSchema = yup.object({
    profitCommisionPercentage: yup
      .string()
      .label(t('profitPercent'))
      .matches(/^\S*$/, 'Space not allowed.')
      // .min(10, (props) => t('must have atleast 10 characters', { ...props, minNumber: 10 }))
      .required((props) => t('isRequired', props)),
    wageredCommisionPercentage: yup
      .string()
      .label(t('wageredPercent'))
      .matches(/^\S*$/, 'Space not allowed.')
      // .min(10, (props) => t('must have atleast 10 characters', { ...props, minNumber: 10 }))
      .required((props) => t('isRequired', props))
  })

  const { handleSubmit, values, handleChange, errors, resetForm, dirty } = useFormik({
    initialValues: { affiliateId: state.id, profitCommisionPercentage: state?.affiliateCommision?.profitCommisionPercentage || '', wageredCommisionPercentage: state?.affiliateCommision?.wageredCommisionPercentage || '' },
    validationSchema: createCommissionSchema,
    onSubmit: async (data) => {
      dispatch(updateAffiliateCommission({
        data,
        onSuccess: () => {
          navigate(ROUTE_PATHS.affiliates)
          // dispatch(fetchAllAffiliates({
          //   limit: rowsPerPage,
          //   offset: 0
          // }))
          resetForm()
          // setCurrentPage(0)
        }
      }))
    }
  })

  return {
    t,
    state,
    navigate,
    handleSubmit,
    values,
    handleChange,
    errors,
    buttonLoading,
    dirty
  }
}
