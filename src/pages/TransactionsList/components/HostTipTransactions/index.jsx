import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useCasinoTransactionsController } from './controller/useCasinoTransactionsController'
// import CustomTextField from 'components/ui-kit/TextField/index'
// import FilterSection from 'components/molecules/FilterSection/index'
// import CustomSelect from 'components/ui-kit/Select/index'

const HostTransactions = () => {
  const {
    t,
    loading,
    // filters,
    // handleFilters,
    // onSearchHandler,
    // onResetFilterHandler,
    allCasinoTransactions,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange
    // transactionTypeFilterOptions
    // actionTypeFilterOptions
  } = useCasinoTransactionsController()
  return (
    <>
      <PageHeader
        titleText='Host Tip Transactions'
        subHeader={t('financialReport')}
      />
      <Card elevation={0}>
        {/* <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.transactionId}
                onChange={(e) => handleFilters('transactionId', e.target.value)}
                label='Transaction ID'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.gameId}
                onChange={(e) => handleFilters('gameId', e.target.value)}
                label='Game ID'
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              />
              <CustomTextField
                value={filters.actioneeId}
                onChange={(e) => handleFilters('actioneeId', e.target.value)}
                label='Player ID'
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              />
              <CustomTextField
                value={filters.eventId}
                onChange={(e) => handleFilters('eventId', e.target.value)}
                label='Event ID'
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              />
              <CustomSelect
                value={filters.actionType}
                onChange={(e) => handleFilters('actionType', e.target.value)}
                items={actionTypeFilterOptions}
                labeltype='filter'
                label='Action Type'
              />
              <CustomSelect
                value={filters.transactionType}
                onChange={(e) =>
                  handleFilters('transactionType', e.target.value)}
                items={transactionTypeFilterOptions}
                labeltype='filter'
                label='Transaction Type'
              />
            </>
          }
        /> */}
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allCasinoTransactions &&
              Math.ceil(Number(allCasinoTransactions.count || 0) / rowsPerPage)
            }
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
    </>
  )
}

export default HostTransactions
