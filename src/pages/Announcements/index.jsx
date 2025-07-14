
import { Card, Box } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllAnnouncementsController } from './controller/useAllAnnouncementController'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'

const Announcements = () => {
  const {
    t,
    navigate,
    loading,
    allAnnouncementsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    filters,
    handleFilters,
    handleOnSearch,
    handleOnResetFilter,
    announcementStatusFilterOption,
    handlePageChange,
    handleRowChange,
    openDialog,
    openPinnedDialog,
    handleDialogClose,
    updateAnnouncementStatusHandler,
    updatePinnedAnnouncementHandler,
    handlePinnedDialogClose
  } = useAllAnnouncementsController()

  return (
    <>
      <PageHeader titleText={t('announcements')} />

      <Card elevation={0}>
        <FilterSection
          onSearchHandler={handleOnSearch}
          onResetFilterHandler={handleOnResetFilter}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.search}
                onChange={e => handleFilters('search', e.target.value)}
                label={t('searchByTitle')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.status}
                onChange={e => handleFilters('status', e.target.value)}
                items={announcementStatusFilterOption}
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
                navigate(ROUTE_PATHS.createAnnouncement, {
                  replace: true
                })
              }}
              className='form-btn'
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value='Create new'
                variant='subtitle1'
              />
            </CustomButton>
          )}
        />

        <Box className='card-table-box'>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allAnnouncementsData && Math.ceil(Number(allAnnouncementsData.count || 0) / rowsPerPage)}
            onPageChange={handlePageChange}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </Box>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={updateAnnouncementStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
      <CustomDialog
        dialogOpen={openPinnedDialog.show}
        handleDialogClose={handlePinnedDialogClose}
        handleAgreeConfirm={updatePinnedAnnouncementHandler}
        title={openPinnedDialog.title}
        subContent={openPinnedDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
    </>
  )
}

export default Announcements
