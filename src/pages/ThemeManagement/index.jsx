
import { Card, CardHeader } from '@mui/material'
import LockResetIcon from '@mui/icons-material/LockReset'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllThemesController } from './controller/useAllThemesController'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import AppLoader from 'components/ui-kit/AppLoader/index'

const ThemeManagement = () => {
  const {
    t,
    navigate,
    loading,
    allThemesData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    resetToDefaultSettingHandler,
    openResetDialog,
    setOpenResetDialog,
    resetLoading
  } = useAllThemesController()

  return (
    <>
      <PageHeader
        titleText={t('themeManagement')}
        action={
          <CustomButton
            variant='contained'
            size='medium'
            startIcon={<LockResetIcon />}
            onClick={() => { setOpenResetDialog(true) }}
          >
            {
              resetLoading
                ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('resetDefault')} />
            }
          </CustomButton>
        }
      />

      <Card elevation={0}>
        <CardHeader
          title={t('themeManagement')}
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
              onClick={() => {
                navigate(ROUTE_PATHS.createThemeSetting, {
                  replace: true
                })
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value='Create new'
                variant='subtitle1'
              />
            </CustomButton>
          }
        />

        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading || resetLoading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allThemesData && Math.ceil(Number(allThemesData.count || 0) / rowsPerPage)}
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

      <CustomDialog
        dialogOpen={openResetDialog}
        handleDialogClose={() => { setOpenResetDialog(false) }}
        handleAgreeConfirm={resetToDefaultSettingHandler}
        title={t('setDefaultTheme')}
        subContent={t('doYouWantToSetDefaultTheme')}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('agree')}
      />
    </>
  )
}

export default ThemeManagement
