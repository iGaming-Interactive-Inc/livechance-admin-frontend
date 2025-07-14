
import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllBannersController } from './controller/useAllBannerController'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const BannersManagement = () => {
  const {
    t,
    navigate,
    loading,
    allBannersData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    deleteBannerHandler
  } = useAllBannersController()

  return (
    <>
      <PageHeader titleText='Banners' />

      <Card elevation={0}>
        <CardHeader
          title='Banners'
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
                navigate(ROUTE_PATHS.createBanner, {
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
        {/* <CardHeader title='-- Filters section -- ' /> */}
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allBannersData && Math.ceil(Number(allBannersData.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={openDialog.isDeleteBtn ? deleteBannerHandler : updateStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={openDialog.isDeleteBtn ? 'Delete' : t('update')}
        agreeButtonLoading={loading}
      />
    </>
  )
}

export default BannersManagement
