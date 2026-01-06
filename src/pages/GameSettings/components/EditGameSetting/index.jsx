import { Card, CardHeader, Divider } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import { useGameSettingController } from './controller/useGameSettingController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { capitalize } from 'utils/common-function/index'

const EditGameSettings = () => {
  const {
    t,
    navigate,
    loading,
    handleSubmit,
    values,
    handleChange,
    errors,
    currencies,
    state,
    isDirtyForm
  } = useGameSettingController()

  return (
    <>
      <PageHeader
        titleText='Game Settings'
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.gameSettings)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />

      <Card sx={{ marginTop: '30px' }} elevation={0}>
        <CardHeader
          sx={{
            borderColor: '#e7eaec',
            borderStyle: 'solid none',
            borderWidth: '2px 1px'
          }}
          title={`Edit ${state && state?.gameDetails ? capitalize(state?.gameDetails.name) : ''} Setting`}
        />
        <div style={{ margin: '10px 15px' }}>
          {currencies?.map(currency => (
            <FormContainer key={currency?.code}>
              <div style={{ minWidth: 60 }}>
                <strong>{currency?.code}</strong>
              </div>
              <CustomTextField
                type='number'
                label={t('Min bet amount')}
                placeholder={t('Min bet amount')}
                variant='outlined'
                id={`${currency?.code}MinBet`}
                name={`${currency?.code}MinBet`}
                value={values?.[`${currency?.code}MinBet`]}
                onChange={handleChange}
                error={errors?.[`${currency?.code}MinBet`]}
                helperText={errors?.[`${currency?.code}MinBet`]}
              />
              <CustomTextField
                type='number'
                label={t('Max bet amount')}
                placeholder={t('Max bet amount')}
                variant='outlined'
                id={`${currency?.code}MaxBet`}
                name={`${currency?.code}MaxBet`}
                value={values?.[`${currency?.code}MaxBet`]}
                onChange={handleChange}
                error={errors?.[`${currency?.code}MaxBet`]}
                helperText={errors?.[`${currency?.code}MaxBet`]}
              />
              <CustomTextField
                type='number'
                label={t('Max profit amount')}
                placeholder={t('Max profit amount')}
                variant='outlined'
                id={`${currency?.code}MaxProfit`}
                name={`${currency?.code}MaxProfit`}
                value={values?.[`${currency?.code}MaxProfit`]}
                onChange={handleChange}
                error={errors?.[`${currency?.code}MaxProfit`]}
                helperText={errors?.[`${currency?.code}MaxProfit`]}
              />
            </FormContainer>
          ))}
          <Divider />
          <FormContainer>
            {/* <CustomTextField
              type='number'
              label={t('houseEdge')}
              placeholder={t('houseEdge')}
              variant='outlined'
              id='houseEdge'
              name='houseEdge'
              value={values.houseEdge}
              onChange={handleChange}
              error={errors.houseEdge}
              helperText={errors.houseEdge}
            /> */}
            {/* {
            state && state?.gameDetails.name === 'atomicRoulette' &&
              <CustomTextField
                type='number'
                label={t('tipsHouseEdge')}
                placeholder={t('tipsHouseEdge')}
                variant='outlined'
                id='tipHouseEdge'
                name='tipHouseEdge'
                value={values.tipHouseEdge}
                onChange={handleChange}
                error={errors.tipHouseEdge}
                helperText={errors.tipHouseEdge}
              />
              } */}
            {
            state && !state?.gameDetails.name === 'atomicRoulette' &&
            <>
              <CustomTextField
                type='number'
                label={t('Min Odds')}
                placeholder={t('Min Odds')}
                disabled
                variant='outlined'
                id='minOdds'
                name='minOdds'
                value={values.minOdds}
                onChange={handleChange}
                error={errors.minOdds}
                helperText={errors.minOdds}
              />
              <CustomTextField
                type='number'
                label={t('Max Odds')}
                placeholder={t('Max Odds')}
                variant='outlined'
                id='maxOdds'
                name='maxOdds'
                value={values.maxOdds}
                onChange={handleChange}
                error={errors.maxOdds}
                helperText={errors.maxOdds}
              />
              <CustomTextField
                type='number'
                label={t('Min Auto Rate')}
                placeholder={t('Min Auto Rate')}
                variant='outlined'
                id='minAutoRate'
                name='minAutoRate'
                value={values.minAutoRate}
                onChange={handleChange}
                error={errors.minAutoRate}
                helperText={errors.minAutoRate}
              />
            </>}
          </FormContainer>

          <CustomButton
            disabled={!isDirtyForm || Object.values(errors).length > 0 || loading}
            variant='contained'
            onClick={handleSubmit}
          >
            {loading
              ? (
                <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
              )
              : (
                <CustomTypography
                  sx={{ fontWeight: 'bold' }}
                  value={t('Submit')}
                />
              )}
          </CustomButton>
        </div>
      </Card>
    </>
  )
}

export default EditGameSettings
