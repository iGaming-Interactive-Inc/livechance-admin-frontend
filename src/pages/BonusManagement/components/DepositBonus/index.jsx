import PageHeader from 'components/molecules/PageHeader/index'
import { Card, Box } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import { useDepositBonusController } from './controller/useDepositBonusController'
import CustomButton from 'components/ui-kit/Button/index'
import FilterSection from 'components/molecules/FilterSection/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const DepositBonus = () => {
  const {
    t,
    loading,
    depositBonus,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    handlePageChange,
    handleRowChange,
    navigate,
    handleOnSearch,
    handleOnResetFilter,
    filters,
    handleFilters,
    handleStatusUpdate,
    openDialog,
    handleDialogClose
  } = useDepositBonusController()
  return (
    <>
      <PageHeader
        titleText={t('depositBonus')}
        subHeader={t('bonusManagement')}
      />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={handleOnSearch}
          onResetFilterHandler={handleOnResetFilter}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.id}
                onChange={(e) => {
                  handleFilters('id', e.target.value)
                }}
                label={t('id')}
                labeltype='filter'
                size='small'
                type='number'
              />
            </>
          }
          OtherActionComponent={
            <CustomButton
              variant='contained'
              color='primary'
              size='small'
              sx={{
                background: (theme) => theme.colors.shamrockGreen,
                py: 1
              }}
              onClick={() => {
                navigate(ROUTE_PATHS.createDepositBonus, {
                  replace: true
                })
              }}
              className='form-btn'
            >
              {t('createNew')}
            </CustomButton>
          }
        />
        <Box className='card-table-box'>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              depositBonus &&
              Math.ceil(Number(depositBonus.count || 0) / rowsPerPage)
            }
            onPageChange={handlePageChange}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </Box>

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
    </>
  )
}

export default DepositBonus
