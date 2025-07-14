import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllAdminsController } from './controller/useAllAdminsController'
// import CustomTypography from 'components/ui-kit/Typography/index'
// import CustomButton from 'components/ui-kit/Button/index'
// import { ROUTE_PATHS } from 'utils/constants/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'
import FilterSection from 'components/molecules/FilterSection/index'

const AdminManagement = () => {
  const {
    t,
    // navigate,
    loading,
    allAdminsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    adminStatusFilterOption,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useAllAdminsController()

  return (
    <>
      <PageHeader titleText={t('admins')} />

      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.email}
                onChange={(e) => handleFilters('email', e.target.value)}
                label={t('searchByEmail')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.status}
                onChange={(e) => handleFilters('status', e.target.value)}
                items={adminStatusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          }
          // OtherActionComponent={
          //   <CustomButton
          //     variant='contained'
          //     color='success'
          //     size='small'
          //     sx={{ background: (theme) => theme.colors.shamrockGreen }}
          //     onClick={() => {
          //       navigate(ROUTE_PATHS.createAdmin, {
          //         replace: true
          //       })
          //     }}
          //   >
          //     <CustomTypography
          //       sx={{ color: 'white', padding: '4px' }}
          //       value={t('createNew')}
          //       variant='subtitle1'
          //     />
          //   </CustomButton>
          // }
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
              allAdminsData &&
              Math.ceil(Number(allAdminsData.count || 0) / rowsPerPage)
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

export default AdminManagement
