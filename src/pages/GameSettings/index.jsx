import { styled, Card, CardHeader, Divider } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import { LOADER_TYPE } from 'utils/constants/index'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllGameSettingController } from './controller/useAllGameSettingController'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { capitalize } from 'utils/common-function/index'

const GameSettings = () => {
  const {
    t,
    data,
    loading,
    gameOddColumns,
    gameCurrencyLimitColumns,
    editGameSettingHandler
  } = useAllGameSettingController()

  return (
    <>
      <PageHeader titleText={t('gameSettings')} subHeader={t('gameManagement')} />
      {loading || !data
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <>
            {data.map((settingData, index) => (
              <div key={settingData.name}>
                <Card elevation={0} sx={{ m: 3 }}>
                  <CardHeader
                    title={`${capitalize(settingData.name)} Game Settings`}
                    titleTypographyProps={{ fontWeight: 'bold' }}
                    action={
                      <CustomButton
                        variant='contained'
                      // color='success'
                        size='small'
                        sx={{
                          marginBottom: '20px',
                          marginLeft: '20px'
                        }}
                        onClick={() => editGameSettingHandler(index)}
                      >
                        <CustomTypography
                          sx={{ fontWeight: 'bold', color: 'white' }}
                          value='Edit'
                        />
                      </CustomButton>
                  }
                  />
                  <div style={{ margin: '0 15px 10px' }}>
                    <CustomTable
                      keyname='currency'
                      loading={loading}
                      rows={settingData.gameCurrencyLimitData}
                      header={gameCurrencyLimitColumns}
                      type='static'
                    />
                  </div>
                  <CardHeader subheader='Odds Setting' subheaderTypographyProps={{ fontWeight: 'bold' }} />
                  <div style={{ margin: '0 15px 10px' }}>
                    <CustomTable
                      keyname='currencyName'
                      loading={loading}
                      rows={settingData.gameOddData}
                      header={gameOddColumns}
                      type='static'
                    />
                  </div>
                </Card>
                <Divider />
                <Divider />
              </div>
            ))}
          </>
          )}
    </>
  )
}

export default GameSettings

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))
