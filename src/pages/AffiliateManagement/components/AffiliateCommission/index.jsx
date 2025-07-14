import { Card, CardHeader } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { ROUTE_PATHS, LOADER_TYPE } from 'utils/constants/index'
import { useAffiliateCommissionController } from './controller/useAffiliateCommissionController'
import CustomTextField from 'components/ui-kit/TextField/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomTypography from 'components/ui-kit/Typography/index'

const AffiliatePlayers = () => {
  const {
    t,
    navigate,
    state,
    handleSubmit,
    values,
    handleChange,
    errors,
    buttonLoading,
    dirty
  } = useAffiliateCommissionController()

  return (
    <>
      <PageHeader
        titleText={`Affiliate: ${state.code}`}
        action={
          <CustomButton variant='contained' size='medium' onClick={() => { navigate(ROUTE_PATHS.affiliates) }}>
            <strong>{t('back')}</strong>
          </CustomButton>
        }
      />

      <Card elevation={0}>
        <CardHeader title={t('affiliateCommission')} />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          columnGap: '10px',
          margin: '10px 15px'
        }}
        >
          <CustomTextField
            type='number'
            label={t('profitPercent')}
            placeholder={t('enterProfitPercent')}
            variant='outlined'
            fullWidth
            id='profitCommisionPercentage'
            name='profitCommisionPercentage'
            value={values.profitCommisionPercentage}
            onChange={handleChange}
            error={errors.profitCommisionPercentage}
            helperText={errors.profitCommisionPercentage}
            enablevalidation={Boolean(values.profitCommisionPercentage || errors.profitCommisionPercentage)}
          />

          <CustomTextField
            type='number'
            label={t('wageredPercent')}
            placeholder={t('enterWageredPercent')}
            variant='outlined'
            fullWidth
            id='wageredCommisionPercentage'
            name='wageredCommisionPercentage'
            value={values.wageredCommisionPercentage}
            onChange={handleChange}
            error={errors.wageredCommisionPercentage}
            helperText={errors.wageredCommisionPercentage}
            enablevalidation={Boolean(values.wageredCommisionPercentage || errors.wageredCommisionPercentage)}
          />

          <CustomButton
            variant='contained'
            disabled={!dirty || !values.wageredCommisionPercentage || !values.profitCommisionPercentage || Object.keys(errors).length > 0}
            color='success'
            size='small'
            sx={{
              height: '45px',
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={handleSubmit}
          >
            {
              buttonLoading
                ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                : <CustomTypography sx={{ color: 'white', padding: '4px' }} value={t('updateCommission')} />
            }
          </CustomButton>
        </div>
      </Card>
    </>
  )
}

export default AffiliatePlayers
