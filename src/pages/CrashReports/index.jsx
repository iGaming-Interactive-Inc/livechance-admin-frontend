import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useCrashGameReportController } from './controller/useCrashGameReportController'

const CrashReports = () => {
  const {
    loading,
    crashGameReportsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange
  } = useCrashGameReportController()

  return (
    <>
      <PageHeader titleText='Crash Report' subHeader='Reports / Crash reports' />

      <Card elevation={0}>
        <CardHeader title='' />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={crashGameReportsData && Math.ceil(Number(crashGameReportsData.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
    </>
  )
}

export default CrashReports
