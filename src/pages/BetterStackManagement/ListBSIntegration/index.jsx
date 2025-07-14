import PageHeader from 'components/molecules/PageHeader/index'
import React from 'react'
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import useListBSIntegrationController from './controller/useListBSIntegrationController'

const ListBSIntegration = () => {
  const {
    t,
    tableColumns,
    loading,
    currentPageRows
  } = useListBSIntegrationController()
  return (
    <>
      <PageHeader
        titleText={t('betterStackIntegrations')}
      />
      <Card elevation={0}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          columnGap: '10px',
          margin: '10px 15px'
        }}
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
          />
        </div>
      </Card>
    </>
  )
}

export default ListBSIntegration
