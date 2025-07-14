import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { pick } from 'lodash'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ROUTE_PATHS, TABLE_CELL_TYPE } from 'utils/constants/index'
import { fetchAllCurrency, fetchAllGameSetting } from 'redux-thunk/thunk/gameSetting'

export const useAllGameSettingController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { allGameSetting, allCurrencies } = useSelector(
    (state) => state.gameSetting
  )
  const loading = useSelector((state) => state.loader.tableLoader)
  const [data, setData] = useState([])
  const [allAvailableCurrency, setAllAvailableCurrency] = useState([])
  const editGameSettingHandler = (index) => {
    navigate(ROUTE_PATHS.editGameSettings, { state: allGameSetting?.filter(game => game.gameId === '5')?.[index] })
  }
  useEffect(() => {
    dispatch(fetchAllGameSetting())
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!allCurrencies?.length) {
      dispatch(fetchAllCurrency())
    } else {
      setAllAvailableCurrency(allCurrencies?.filter(curr => curr?.primary) || [])
    }
  }, [allCurrencies?.length])

  useEffect(() => {
    if (allGameSetting) {
      const Data = allGameSetting.filter(game => game.gameId === '5').map((gameSettings) => {
        const gameCurrencyLimitData = [
          { keyName: 'Min bet amount', ...gameSettings.minBet },
          { keyName: 'Max bet amount', ...gameSettings.maxBet },
          { keyName: 'Max Profit amount', ...gameSettings.maxProfit }
        ]
        const gameOddData = [
          pick(gameSettings, [
            'houseEdge',
            'minOdds',
            'maxOdds',
            'minAutoRate'
          ])
        ]
        return {
          gameOddData,
          gameCurrencyLimitData,
          name: gameSettings.gameDetails.name
        }
      })
      setData(Data)
      // setAllAvailableCurrency(Object.keys(allGameSetting?.[0]?.maxBet, ['USD']))
    }
  }, [allGameSetting])

  const gameCurrencyLimitColumns = useMemo(() => {
    const initialTableHeading = [
      {
        id: uuidv4(),
        label: t('#'),
        value: 'keyName',
        type: TABLE_CELL_TYPE.text
      }
    ]
    let tableHeading = [...initialTableHeading]
    if (allAvailableCurrency?.length) {
      tableHeading = [...initialTableHeading, ...allAvailableCurrency.map((currency) => ({
        id: uuidv4(),
        label: currency?.code,
        value: currency?.code,
        type: TABLE_CELL_TYPE.text
      }))]
    }
    return tableHeading
  }, [allAvailableCurrency])

  const gameOddColumns = [
    // {
    //   id: uuidv4(),
    //   label: t('houseEdge'),
    //   value: 'houseEdge',
    //   type: TABLE_CELL_TYPE.number
    // },
    {
      id: uuidv4(),
      label: t('minOdds'),
      value: 'minOdds',
      type: TABLE_CELL_TYPE.number
    },
    {
      id: uuidv4(),
      label: t('maxOdds'),
      value: 'maxOdds',
      type: TABLE_CELL_TYPE.number
    },
    {
      id: uuidv4(),
      label: t('minAutoRate'),
      value: 'minAutoRate',
      type: TABLE_CELL_TYPE.number
    }
  ]

  return {
    t,
    loading,
    navigate,
    data,
    gameOddColumns,
    gameCurrencyLimitColumns,
    editGameSettingHandler
  }
}
