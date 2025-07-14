import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useLoginLogController } from './controller/useLoginLogController'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import DateRangePickerInput from 'components/ui-kit/DateRangePickerInput/index'

const LoginLog = () => {
  const {
    t,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    datePickerHandler,
    allAdminsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange
  } = useLoginLogController()
  return (
    <>
      <PageHeader titleText={t('loginLogs')} subHeader={t('admins')} />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters?.name}
                onChange={(e) => handleFilters('name', e?.target?.value)}
                label={t('Name')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.loginIp}
                onChange={(e) => handleFilters('loginIp', e?.target?.value)}
                label={t('ip')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.loginDeviceCode}
                onChange={(e) =>
                  handleFilters('loginDeviceCode', e?.target?.value)}
                label={t('loginDeviceCode')}
                labeltype='filter'
                size='small'
              />
            </>
          }
        />

        <div style={{ margin: '10px 15px' }}>
          <DateRangePickerInput
            startText={t('startDate')}
            endText={t('endDate')}
            value={[filters.startDate, filters.endDate]}
            onChange={datePickerHandler}
            type='dateFilter'
          />
        </div>

        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allAdminsData &&
              Math.ceil(Number(allAdminsData.count || 0) / rowsPerPage)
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

export default LoginLog
