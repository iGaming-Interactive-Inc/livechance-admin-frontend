import { Card, Box } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useGamesAggregatorController } from './controller/useGamesAggregatorController'

const GamesAggregators = () => {
  const {
    t,
    loading,
    allAggregatorsData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    handlePageChange,
    handleRowChange
  } = useGamesAggregatorController()
  return (
    <>
      <PageHeader
        titleText={t('aggregators')}
        subHeader={t('gameManagement')}
      />
      <Card elevation={0}>
        <Box className='card-table-box'>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allAggregatorsData &&
              Math.ceil(Number(allAggregatorsData.count || 0) / rowsPerPage)
            }
            onPageChange={handlePageChange}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </Box>
      </Card>
    </>
  )
}

export default GamesAggregators
