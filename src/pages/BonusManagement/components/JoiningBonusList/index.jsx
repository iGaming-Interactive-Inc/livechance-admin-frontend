import { Card, CardHeader } from '@mui/material'
import { LOADER_TYPE } from 'utils/constants/index'
import CustomTable from 'components/ui-kit/Table/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import { StyledLoaderDiv } from 'App.styles'
import { useJoiningBonusListController } from './controller/useJoiningBonusListController'

const JoiningBonusList = () => {
  const {
    t,
    loading,
    allJoiningBonus,
    openDialog,
    handleDialogClose,
    handleStatusUpdate,
    joiningBonusTableData,
    bonusCurrencyLimitColumns,
    otherBonusDetailColumn
  } = useJoiningBonusListController()

  return (
    <Card elevation={0}>
      {
        (!allJoiningBonus || !joiningBonusTableData)
          ? (
            <StyledLoaderDiv>
              <AppLoader variant={LOADER_TYPE.SCALE} />
            </StyledLoaderDiv>
            )
          : (
            <>
              <CardHeader title={t('joiningBonus')} />
              <div style={{ margin: '0 15px 10px' }}>
                <CustomTable
                  keyname='currencyName'
                  loading={loading}
                  rows={joiningBonusTableData?.joiningBonusOtherDetails || []}
                  header={otherBonusDetailColumn}
                  type='static'
                />
              </div>

              <div style={{ margin: '0 15px 10px' }}>
                <CustomTable
                  keyname='currency'
                  loading={loading}
                  rows={joiningBonusTableData?.bonusCurrencyLimitData || []}
                  header={bonusCurrencyLimitColumns}
                  type='static'
                />
              </div>
            </>
            )
      }
      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={handleStatusUpdate}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
    </Card>
  )
}

export default JoiningBonusList
