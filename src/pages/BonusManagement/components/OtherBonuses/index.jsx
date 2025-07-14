import PageHeader from 'components/molecules/PageHeader/index'
import { Card, Box } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import { useOtherBonusesController } from './controller/useOtherBonusController'
import { ROUTE_PATHS } from 'utils/constants/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const OtherBonuses = () => {
  const {
    t,
    loading,
    allRewards,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    handlePageChange,
    handleRowChange,
    handleOnSearch,
    handleStatusUpdate,
    handleOnResetFilter,
    handleFilters,
    openDialog,
    handleDialogClose,
    filters,
    navigate
  } = useOtherBonusesController()
  return (
    <>
      <PageHeader
        titleText={t('specialBonuses')}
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
                onChange={(e) => { handleFilters('id', e.target.value) }}
                label={t('id')}
                labeltype='filter'
                size='small'
                type='number'
              />
              <CustomTextField
                value={filters.title}
                onChange={e => handleFilters('title', e.target.value)}
                label={t('searchByTitle')}
                labeltype='filter'
                size='small'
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
                navigate(ROUTE_PATHS.createOtherBonus, {
                  replace: true
                })
              }}
              className='form-btn'
            >{t('createNew')}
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
              allRewards &&
              Math.ceil(Number(allRewards.count) / rowsPerPage)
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

export default OtherBonuses
