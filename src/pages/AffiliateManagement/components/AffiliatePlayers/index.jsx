import { Card, CardHeader, Divider } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import CustomButton from 'components/ui-kit/Button/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAffiliatePlayersController } from './controller/useAffiliatePlayersController'
import { ROUTE_PATHS } from 'utils/constants/index'

const AffiliatePlayers = () => {
  const {
    t,
    loading,
    navigate,
    state,
    tableRowsData,
    affiliateStatData,
    tableColumns
  } = useAffiliatePlayersController()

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
        <CardHeader title={t('affiliateStats')} />
        <div style={{ margin: '0 15px 20px', fontSize: 16 }}>
          <span>
            Total Wins: <strong>{affiliateStatData ? Number(affiliateStatData.totalCustomWin || 0).toFixed(6) : '-'}</strong>
          </span> <br />
          <span>
            Total Bets: <strong>{affiliateStatData ? Number(affiliateStatData.totalCustomBet || 0).toFixed(6) : '-'}</strong>
          </span>
          <br />
          <span>
            Total System Profit: <strong>{affiliateStatData ? Number(affiliateStatData.totalSystemProfit || 0).toFixed(6) : '-'}</strong>
          </span>
          <br />
          <span>
            Profit Commission: <strong>{affiliateStatData ? Number(affiliateStatData.affiliatesProfitCommision || 0).toFixed(6) : '-'}</strong>
          </span>
          <br />
          <span>
            Wagered Commission: <strong>{affiliateStatData ? Number(affiliateStatData.affiliatesWageredCommision || 0).toFixed(6) : '-'}</strong>
          </span>
        </div>

        {/* <Divider />
        <CardHeader
          title={t('commissionSettlement')}
        />
        <div style={{ margin: '0 15px 20px', fontSize: 16 }}>
        <span>
          {t('totalCommission')} <strong>{affiliateStatData ? Number((+affiliateStatData.affiliatesProfitCommision + +affiliateStatData.affiliatesWageredCommision)|| 0).toFixed(6) : '-'}</strong>
        </span>
        <CustomButton variant='outlined' size='medium' style={{ margin: '0 15px' }}onClick={() => { navigate(ROUTE_PATHS.affiliates) }}>
            <strong>{t('settleCommission')}</strong>
          </CustomButton>
        </div> */}

        <Divider />

        <CardHeader
          title={t('associatedPlayers')}
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={tableRowsData}
            header={tableColumns}
            type='static'
          />
        </div>
      </Card>
    </>
  )
}

export default AffiliatePlayers
