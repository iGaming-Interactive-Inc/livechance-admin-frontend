import { Card, Box } from '@mui/material'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomTable from 'components/ui-kit/Table/index'
import { useBonusController } from './controller/useBonusController'

const BonusManagement = () => {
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
  } = useBonusController()
  return (
    <>
      <PageHeader
        titleText={t('depositBonus')}
        subHeader={t('bonusManagement')}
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

export default BonusManagement
