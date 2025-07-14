
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllSubscribedUserController } from './controller/useAllSubscribedUserController'

const BannersManagement = () => {
  const {
    loading,
    subscribedUserData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange
  } = useAllSubscribedUserController()

  return (
    <>
      <PageHeader titleText='Subscribed Users' />

      <Card elevation={0}>
        {/* <CardHeader title='-- Filters section -- ' /> */}
        <div style={{ margin: '10px 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={subscribedUserData && Math.ceil(Number(subscribedUserData.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
    </>
  )
}

export default BannersManagement
