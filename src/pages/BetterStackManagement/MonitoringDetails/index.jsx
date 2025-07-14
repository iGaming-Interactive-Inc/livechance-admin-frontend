import { ROUTE_PATHS } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomButton from 'components/ui-kit/Button/index'
import { useMonitoringDetailsController } from './controller/useMonitoringDetailsController'
import { Box, TableCell, TableRow, Card, Table, TableBody } from '@mui/material'

const MonitoringDetails = () => {
  const {
    t,
    state,
    navigate,
    singleMonitoringDetails
  } = useMonitoringDetailsController()

  return (
    <>
      <PageHeader
        titleText={t('betterStack')}
        subHeader={`Monitoring/${state?.id}/view`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.listBSIntegration) }}>
            {t('back')}
          </CustomButton>
        }
      />

      <Box>
        <Card elevation={0}>
          {singleMonitoringDetails &&
            <div style={{ margin: '0 15px 10px' }}>
              <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
                <TableBody>
                  <TableRow>
                    <TableCell variant='head'>{t('id')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.id}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('type')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.type || '-'}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('url')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.url}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('pronounceableName')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.pronounceable_name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('teamName')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.team_name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('call')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.call ? 'True' : 'False'}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('sms')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.sms ? 'True' : 'False'}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('email')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.email ? 'True' : 'False'}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('push')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.push ? 'True' : 'False'}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell variant='head'>{t('monitorType')}</TableCell>
                    <TableCell>{singleMonitoringDetails.monitor.data.attributes.monitor_type}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>}
        </Card>
      </Box>

    </>
  )
}

export default MonitoringDetails
