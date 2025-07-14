import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import DateRangePickerInput from 'components/ui-kit/DateRangePickerInput/index'
import { useLoginLogsController } from './controller/useAllLoginLogsController'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'

const LoginLog = () => {
  const {
    t,
    loginLogsColumns,
    filter,
    searchHandler,
    datePickerHandler,
    handleFilters,
    onResetFilterHandler,
    deviceTypeFilterOption,
    pageChangeHandler,
    currentPage,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    loginLogsCount,
    loading
  } = useLoginLogsController()
  return (
    <>
      <PageHeader titleText={t('loginLogs')} subHeader={t('players')} />
      <Card elevation={0}>
        <DateRangePickerInput
          startText={t('StartDate')}
          endText={t('endDate')}
          value={[filter.startDate, filter.endDate]}
          onChange={datePickerHandler}
          type='dateFilter'
        />
        <FilterSection
          onSearchHandler={searchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filter.userId}
                onChange={(e) => handleFilters('userId', e.target.value)}
                label={t('playerId')}
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              />
              <CustomTextField
                value={filter.userName}
                onChange={(e) => handleFilters('userName', e.target.value)}
                label={t('playerName')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filter.loginIp}
                onChange={(e) => handleFilters('loginIp', e.target.value)}
                label={t('loginIp')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filter.deviceType}
                onChange={(e) => handleFilters('deviceType', e.target.value)}
                items={deviceTypeFilterOption}
                labeltype='filter'
                label={t('deviceType')}
              />
            </>
          }
        />
        <Card elevation={0}>
          <div style={{ margin: '20px 15px 10px' }}>
            <CustomTable
              loading={loading}
              rows={currentPageRows}
              header={loginLogsColumns}
              type='static'
              currentPage={currentPage + 1}
              totalPage={
                loginLogsCount &&
                Math.ceil(Number(loginLogsCount || 0) / rowsPerPage)
              }
              rowsPerPage={rowsPerPage}
              onPageChange={pageChangeHandler}
              onRowPerPageChange={handleRowChange}
            />
          </div>
        </Card>
      </Card>
    </>
  )
}

export default LoginLog
