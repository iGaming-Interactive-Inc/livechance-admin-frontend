
import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllCmsController } from './controller/useAllCmsListController'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const CmsManagement = () => {
  const {
    t,
    navigate,
    loading,
    allCmsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useAllCmsController()

  return (
    <>
      <PageHeader titleText={t('cms')} />

      <Card elevation={0}>
        <CardHeader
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
                navigate(ROUTE_PATHS.createCms, {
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
            totalPage={allCmsData && Math.ceil(Number(allCmsData.count || 0) / rowsPerPage)}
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

export default CmsManagement
