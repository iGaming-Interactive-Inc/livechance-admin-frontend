import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useCasinoGamesController } from './controller/useCasinoGamesController'

const GamesAggregators = () => {
  const {
    t,
    loading,
    allCasinoGamesData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    openDialog,
    gameLoadLoader,
    pageChangeHandler,
    handleRowChange,
    handleLoadNewGames,
    handleDialogClose,
    updateStatusHandler
  } = useCasinoGamesController()

  return (
    <>
      <PageHeader
        titleText={t('casinoGames')}
        subHeader={t('gameManagement')}
      />
      <Card elevation={0}>
        <CardHeader
          subheader={`Total Casino Games: ${allCasinoGamesData?.count || 0}`}
          action={
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{
                marginBottom: '20px',
                marginLeft: '20px',
                marginRight: '8px',
                background: (theme) => theme.colors.shamrockGreen
              }}
              disabled={gameLoadLoader}
              onClick={() => {
                handleLoadNewGames()
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value='Load New Updated Games'
                variant='subtitle1'
              />
            </CustomButton>
          }
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading || gameLoadLoader}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allCasinoGamesData &&
              Math.ceil(Number(allCasinoGamesData.count || 0) / rowsPerPage)
            }
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={updateStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
    </>
  )
}

export default GamesAggregators
