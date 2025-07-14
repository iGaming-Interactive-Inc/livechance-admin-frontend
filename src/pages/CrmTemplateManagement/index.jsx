
import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useCrmTemplateListController } from './controller/useCrmTemplateListController'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import ScheduleMail from './components/ScheduleMail/index'

const CrmTemplateManagement = () => {
  const {
    t,
    navigate,
    loading,
    allCrmData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    showScheduleMailDialog,
    closeScheduleMailDialog,
    selectedCrm
  } = useCrmTemplateListController()

  return (
    <>
      <PageHeader titleText={t('CRM template')} />

      <Card elevation={0}>
        <CardHeader
          title={t('CRM template')}
          action={
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{
                marginBottom: '20px',
                marginLeft: '20px',
                marginRight: '8px',
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => {
                navigate(ROUTE_PATHS.createCrmTemplate, {
                  replace: true
                })
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value='Create new'
                variant='subtitle1'
              />
            </CustomButton>
          }
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allCrmData && Math.ceil(Number(allCrmData.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>

        {selectedCrm &&
          <ScheduleMail
            t={t}
            selectedCrm={selectedCrm}
            showScheduleMailDialog={showScheduleMailDialog}
            closeScheduleMailDialog={closeScheduleMailDialog}
          />}
      </Card>
    </>
  )
}

export default CrmTemplateManagement
