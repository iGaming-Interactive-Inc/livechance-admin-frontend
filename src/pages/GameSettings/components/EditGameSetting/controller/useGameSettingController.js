import * as yup from 'yup'
import { useFormik } from 'formik'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ROUTE_PATHS } from 'utils/constants/index'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllCurrency, updateGameSetting } from 'redux-thunk/thunk/gameSetting'
import { useEffect, useMemo, useState } from 'react'

export const useGameSettingController = () => {
  const { t } = useTranslation()
  const { state } = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const loading = useSelector((state) => state.loader.submitButtonLoader)
  const [currencies, setCurrencies] = useState([])

  const [initialFormState, setInitialFormState] = useState(null)
  const { allCurrencies } = useSelector((state) => state.gameSetting)

  useEffect(() => {
    if (!allCurrencies?.length) {
      dispatch(fetchAllCurrency())
    } else {
      setCurrencies(allCurrencies?.filter(currency => currency?.code !== 'USD') || [])
    }
  }, [allCurrencies])

  useEffect(() => {
    if (state && currencies?.length) {
      const initials = {
        initialValues: {
          houseEdge: 0,
          minOdds: state?.minOdds,
          maxOdds: state?.maxOdds,
          minAutoRate: state?.minAutoRate,
          tipHouseEdge: state?.tipHouseEdge
        }
      }
      let currencyListWithValues = {}
      currencies.forEach(currency => {
        const obj = {
          [`${currency?.code}MinBet`]: state?.minBet?.[currency?.code],
          [`${currency?.code}MaxBet`]: state?.maxBet?.[currency?.code],
          [`${currency?.code}MaxProfit`]: state?.maxProfit?.[currency?.code]
        }
        currencyListWithValues = { ...currencyListWithValues, ...obj }
      })
      setInitialFormState({ ...currencyListWithValues, ...initials?.initialValues })
    }
  }, [state, currencies?.length])

  const editGameSettingSchema = useMemo(() => {
    let currencyListSchema = {}
    currencies.forEach(currency => {
      const obj = {
        [`${currency?.code}MinBet`]: yup
          .number()
          .label(t(`${currency?.code}MinBet`))
          .min(0, (props) =>
            t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
          )
          .required((props) => t('isRequired', props)),
        [`${currency?.code}MaxBet`]: yup
          .number()
          .label(t(`${currency?.code}MaxBet`))
          .min(0, (props) =>
            t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
          )
          .required((props) => t('isRequired', props)),
        [`${currency?.code}MaxProfit`]: yup
          .number()
          .label(t(`${currency?.code}MaxProfit`))
          .min(0, (props) =>
            t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
          )
          .required((props) => t('isRequired', props))
      }
      currencyListSchema = { ...currencyListSchema, ...obj }
    })

    return yup.object({
      ...currencyListSchema,
      // houseEdge: yup
      //   .number()
      //   .label(t('houseEdge'))
      //   .min(0, (props) =>
      //     t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
      //   )
      //   .required((props) => t('isRequired', props)),
      minOdds: yup
        .number()
        .label(t('minOdds'))
        .min(0, (props) =>
          t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
        )
        .required((props) => t('isRequired', props)),
      maxOdds: yup
        .number()
        .label(t('maxOdds'))
        .min(0, (props) =>
          t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
        )
        .required((props) => t('isRequired', props)),
      minAutoRate: yup
        .number()
        .label(t('minAutoRate'))
        .min(0, (props) =>
          t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
        )
        .required((props) => t('isRequired', props)),
      tipHouseEdge: yup
        .number()
        .nullable()
        .label(t('tipHouseEdge'))
        .min(0, (props) =>
          t('mustBeAtLastCharacters', { ...props, minNumber: 0 })
        )
    })
  }, [currencies])
  const { handleSubmit, values, handleChange, errors, dirty } = useFormik({
    initialValues: {
      houseEdge: 0,
      tipHouseEdge: state?.tipHouseEdge === null ? null : state?.tipHouseEdge || 0,
      minOdds: state?.minOdds,
      maxOdds: state?.maxOdds,
      minAutoRate: state?.minAutoRate,
      ...initialFormState
    },
    enableReinitialize: true,
    validationSchema: editGameSettingSchema,
    onSubmit: (formValues) => {
      const formattedData = getFormattedData(formValues, currencies)
      extraKeys.forEach((key) => {
        delete formattedData[key]
      })
      dispatch(
        updateGameSetting({
          data: {
            ...state,
            ...formattedData,
            ...(state.tipHouseEdge === null && { tipHouseEdge: undefined })
          },
          onSuccess: () => navigate(ROUTE_PATHS.gameSettings)
        })
      )
    }
  })

  return {
    navigate,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading,
    currencies,
    t,
    state,
    isDirtyForm: dirty
  }
}

const extraKeys = []

const getFormattedData = (data, currencies) => {
  const minBet = {}
  const maxBet = {}
  const maxProfit = {}

  currencies.forEach(currency => {
    const code = currency?.code
    minBet[code] = String(data[`${code}MinBet`])
    maxBet[code] = String(data[`${code}MaxBet`])
    maxProfit[code] = String(data[`${code}MaxProfit`])
    extraKeys.push(`${code}MinBet`, `${code}MaxBet`, `${code}MaxProfit`)
  })

  return {
    minBet,
    maxBet,
    maxProfit,
    ...data
  }
}
