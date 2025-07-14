import PageHeader from 'components/molecules/PageHeader/index'
import { Card, Box } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import { useDailyCashbackController } from './controller/useDailyCashbackController'

const DailyCashback = () => {
  const {
    t,
    loading,
    allRewards,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    handlePageChange,
    handleRowChange,
    handleStatusUpdate,
    openDialog,
    handleDialogClose
  } = useDailyCashbackController()
  return (
    <>
      <PageHeader
        titleText={t('cashback')}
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
              allRewards &&
              Math.ceil(Number(allRewards.count || 0) / rowsPerPage)
            }
            onPageChange={handlePageChange}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </Box>

        <CustomDialog
          dialogOpen={openDialog.show}
          handleDialogClose={handleDialogClose}
          handleAgreeConfirm={handleStatusUpdate}
          title={openDialog.title}
          subContent={openDialog.message}
          buttonFirstString={t('cancel')}
          buttonSecondString={t('update')}
        />
      </Card>
    </>
  )
}

export default DailyCashback
