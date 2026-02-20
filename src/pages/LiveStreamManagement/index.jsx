import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomSelect from 'components/ui-kit/Select/index'
import { useLiveStreamManagementController } from './controller/useLiveStreamManagementController'

const LiveStreamManagement = () => {
  const {
    t,
    loading,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    activeLiveStreams,
    filters,
    handleFilters,
    onResetFilterHandler,
    onSearchHandler,
    statusFilterOption,
    openDialog,
    handleDialogClose,
    endStreamHandler
  } = useLiveStreamManagementController()

  return (
    <>
      <PageHeader
        titleText={t('livestreams')}
        subHeader={t('systemManagement')}
      />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomSelect
                value={filters.status}
                onChange={e => handleFilters('status', e.target.value)}
                items={statusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          )}
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='meetingId'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              activeLiveStreams &&
              Math.ceil(Number(activeLiveStreams.count || 0) / rowsPerPage)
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
        handleAgreeConfirm={endStreamHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString='End Stream'
        agreeButtonLoading={loading}
      />
    </>
  )
}

export default LiveStreamManagement
