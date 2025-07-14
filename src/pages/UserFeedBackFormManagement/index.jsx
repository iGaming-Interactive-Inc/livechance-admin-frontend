
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'
import { useUserFeedBackFormController } from './controller/useFeedBackFormMangmentController'

const UserFeedBackFormManagement = () => {
  const {
    t,
    loading,
    allUserFeedBackData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    sortingByFilterOption,
    sortingOrderFilterOption,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useUserFeedBackFormController()

  return (
    <>
      <PageHeader titleText={t('User Feedbacks')} />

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
                value={filters.sortingBy}
                onChange={e => handleFilters('sortingBy', e.target.value)}
                items={sortingByFilterOption}
                labeltype='filter'
                label={t('Sort By')}
              />
              <CustomSelect
                value={filters.sortingOrder}
                onChange={e => handleFilters('sortingOrder', e.target.value)}
                items={sortingOrderFilterOption}
                labeltype='filter'
                label={t('orderBy')}
              />
            </>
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
            totalPage={allUserFeedBackData && Math.ceil(Number(allUserFeedBackData.count || 0) / rowsPerPage)}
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

export default UserFeedBackFormManagement
