import { Card, IconButton } from '@mui/material'
import SaveAltIcon from '@mui/icons-material/SaveAlt'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomSelect from 'components/ui-kit/Select/index'
// import CustomTextField from 'components/ui-kit/TextField/index'
import { usePaymentTransactionController } from './controller/paymentTransactionController'
import CustomTextField from 'components/ui-kit/TextField/index'

const PaymentTransactions = () => {
  const {
    t,
    loading,
    onDownloadReport,
    allTransactionsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    // currencyFilterOption,
    sortingByFilterOption,
    transactionTypeFilterOption,
    sortingOrderFilterOption,
    currencyFilterOption
  } = usePaymentTransactionController()

  return (
    <>
      <PageHeader
        titleText={t('paymentTransactions')}
        subHeader={t('transactions')}
      />

      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.userName}
                onChange={(e) => handleFilters('userName', e.target.value)}
                label='User Name'
                labeltype='filter'
                size='small'
              />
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
                value={filters.transactionType}
                onChange={e => handleFilters('transactionType', e.target.value)}
                items={transactionTypeFilterOption}
                labeltype='filter'
                label={t('Transaction Type')}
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
              {/* <CustomTextField
                value={filters.transactionId}
                onChange={e => handleFilters('transactionId', e.target.value)}
                label={t('searchByTransactionId')}
                labeltype='filter'
                size='small'
              /> */}
            </>
          )}
          OtherActionComponent={(
            <IconButton
              sx={{
                background: '#4F46E5',
                ':hover': {
                  background: '#1a147c'
                }
              }}
              onClick={onDownloadReport}
            >
              <SaveAltIcon sx={{ fill: '#fff' }} />
            </IconButton>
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
            totalPage={allTransactionsData && Math.ceil(Number(allTransactionsData.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
    </>
  )
}

export default PaymentTransactions
