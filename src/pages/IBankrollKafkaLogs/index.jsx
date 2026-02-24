import { Card, IconButton } from '@mui/material'
import SaveAltIcon from '@mui/icons-material/SaveAlt'
import PageHeader from 'components/molecules/PageHeader/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTable from 'components/ui-kit/Table/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'
import DateRangePickerInput from 'components/ui-kit/DateRangePickerInput/index'
import { useIBankrollKafkaLogsController } from './controller/useIBankrollKafkaLogsController'

const IBankrollKafkaLogs = () => {
  const {
    t,
    loading,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    pageChangeHandler,
    allLogs,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    datePickerHandler,
    whitelistedOptions,
    onDownloadCsv
  } = useIBankrollKafkaLogsController()

  return (
    <>
      <PageHeader
        titleText={t('ibankrollKafkaLogs')}
        subHeader={t('systemManagement')}
      />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.userId}
                onChange={(e) => handleFilters('userId', e.target.value)}
                label='User ID'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.username}
                onChange={(e) => handleFilters('username', e.target.value)}
                label={t('username')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.betId}
                onChange={(e) => handleFilters('betId', e.target.value)}
                label='Bet ID'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.status}
                onChange={(e) => handleFilters('status', e.target.value)}
                label={t('status')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.type}
                onChange={(e) => handleFilters('type', e.target.value)}
                label={t('type')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.provider}
                onChange={(e) => handleFilters('provider', e.target.value)}
                label={t('provider')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.currency}
                onChange={(e) => handleFilters('currency', e.target.value)}
                label={t('currency')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.whitelisted}
                onChange={(e) => handleFilters('whitelisted', e.target.value)}
                items={whitelistedOptions}
                labeltype='filter'
                label='Whitelisted'
              />
            </>
          )}
          DatePickerFields={(
            <>
              <DateRangePickerInput
                startText='From'
                endText='To'
                value={[filters.startDate, filters.endDate]}
                onChange={datePickerHandler}
                type='dateFilter'
              />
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
              onClick={onDownloadCsv}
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
            totalPage={allLogs && Math.ceil(Number(allLogs.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
    </>
  )
}

export default IBankrollKafkaLogs
