import { Card } from '@mui/material'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomTable from 'components/ui-kit/Table/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useRoleManagementController } from './controller/useRoleManagementController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'

const RoleManagement = () => {
  const {
    t,
    navigate,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    allRolesData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useRoleManagementController()
  return (
    <>
      <PageHeader titleText={t('roleManagement')} subHeader={t('admins')} />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.role}
                onChange={(e) => handleFilters('role', e.target.value)}
                label={t('roleName')}
                labeltype='filter'
                size='small'
              />
            </>
          }
          OtherActionComponent={
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => {
                navigate(ROUTE_PATHS.createRole, {
                  replace: true
                })
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value={t('createNew')}
                variant='subtitle1'
              />
            </CustomButton>
          }
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allRolesData &&
              Math.ceil(Number(allRolesData.count || 0) / rowsPerPage)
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

export default RoleManagement
