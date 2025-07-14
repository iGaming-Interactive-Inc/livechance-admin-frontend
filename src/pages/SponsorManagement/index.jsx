
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllSponsorsController } from './controller/useAllSponsorsController'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'

const SponsorsManagement = () => {
  const {
    t,
    navigate,
    loading,
    allSponsorsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    sponsorStatusFilterOption,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useAllSponsorsController()

  return (
    <>
      <PageHeader titleText={t('sponsors')} />

      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.search}
                onChange={e => handleFilters('search', e.target.value)}
                label={t('searchByName')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.status}
                onChange={e => handleFilters('status', e.target.value)}
                items={sponsorStatusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          )}
          OtherActionComponent={(
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{ background: (theme) => theme.colors.shamrockGreen }}
              onClick={() => {
                navigate(ROUTE_PATHS.createSponsor, {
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
            totalPage={allSponsorsData && Math.ceil(Number(allSponsorsData.count || 0) / rowsPerPage)}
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

export default SponsorsManagement
