
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useOperationLogController } from './controller/useOperationLogController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomSelect from 'components/ui-kit/Select/index'

const OperationLog = () => {
  const {
    t,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    allPlayersData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    operationTypeFilterOption
  } = useOperationLogController()
  return (
    <>
      <PageHeader titleText='Operation Log' subHeader='Admins' />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.operator}
                onChange={e => handleFilters('operator', e.target.value)}
                label='Operator'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.ip}
                onChange={e => handleFilters('ip', e.target.value)}
                label='IP'
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.operatorType}
                onChange={e => handleFilters('operatorType', e.target.value)}
                items={operationTypeFilterOption}
                labeltype='filter'
                label={t('status')}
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
            totalPage={allPlayersData && Math.ceil(Number(allPlayersData.count || 0) / rowsPerPage)}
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

export default OperationLog
