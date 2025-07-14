
import { Card } from '@mui/material'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomTable from 'components/ui-kit/Table/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useIpManagementController } from './controller/useIpManagementController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'

const IpManagement = () => {
  const {
    t,
    navigate,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    allPlayersData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useIpManagementController()
  return (
    <>
      <PageHeader titleText='IP Management' subHeader='Admins' />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.accountId}
                onChange={e => handleFilters('accountId', e.target.value)}
                label='Account ID'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.account}
                onChange={e => handleFilters('account', e.target.value)}
                label='Account'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.ip}
                onChange={e => handleFilters('ip', e.target.value)}
                label='IP'
                labeltype='filter'
                size='small'
              />
            </>
          )}
          OtherActionComponent={(
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => {
                navigate(ROUTE_PATHS.createUser, {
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
          )}
        />

        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allPlayersData && Math.ceil(Number(allPlayersData.count || 0) / rowsPerPage)}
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

export default IpManagement
