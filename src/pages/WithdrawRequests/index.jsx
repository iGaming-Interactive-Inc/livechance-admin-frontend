import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useWithdrawRequestListController } from './controller/useWithdrawRequestListController'
import CustomSelect from 'components/ui-kit/Select/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import RejectionContent from './components/RejectionContent/index'
import CustomTextField from 'components/ui-kit/TextField/index'

const WithdrawRequests = () => {
  const {
    t,
    loading,
    allWithdrawRequests,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    currencyFilterOption,
    sortingByFilterOption,
    sortingOrderFilterOption,
    handleRowChange,
    openDialog,
    handleDialogClose,
    handleRejectRequest,
    rejectionReason,
    setRejectionReason
  } = useWithdrawRequestListController()

  return (
    <>
      <PageHeader
        titleText='Withdraw Requests'
        subHeader='Withdraw Requests'
      />

      <Card elevation={0}>
        <CardHeader title='Withdraw Requests' />
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomSelect
                value={filters.currencyCode}
                onChange={e => handleFilters('currencyCode', e.target.value)}
                items={currencyFilterOption}
                labeltype='filter'
                label={t('currency')}
              />
              <CustomSelect
                value={filters.status}
                onChange={e => handleFilters('status', e.target.value)}
                items={statusFilterOption}
                labeltype='filter'
                label={t('status')}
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
              <CustomTextField
                value={filters.transactionId}
                onChange={e => handleFilters('transactionId', e.target.value)}
                label={t('searchByTransactionId')}
                labeltype='filter'
                size='small'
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
            totalPage={allWithdrawRequests && Math.ceil(Number(allWithdrawRequests.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={handleRejectRequest}
        title='Reject Withdraw Request'
        subContent={<RejectionContent rejectionReason={rejectionReason} setRejectionReason={setRejectionReason} />}
        buttonFirstString='Cancel Rejection'
        buttonSecondString='Reject Request'
        agreeButtonLoading={loading}
      />
    </>
  )
}

export default WithdrawRequests
