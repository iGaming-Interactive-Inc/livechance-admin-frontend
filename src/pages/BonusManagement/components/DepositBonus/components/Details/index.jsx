// todo: Later remove this file if not needed

import moment from 'moment'
import {
  Table,
  TableCell,
  TableBody,
  TableRow,
  Grid,
  Card,
  CardHeader
  , Box, Paper, TableContainer
} from '@mui/material'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomButton from 'components/ui-kit/Button/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { useDepositBonusDetailsController } from './controller/useDepositBonusDetailsController'
import { StyledLoaderDiv } from 'App.styles'

const DepositBonusDetails = () => {
  const {
    t,
    bonusId,
    navigate,
    bonusDetails,
    loading
  } = useDepositBonusDetailsController()
  return (
    <>
      <PageHeader
        titleText={t('bonus')}
        subHeader={`Bonus/${bonusId}/view`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.depositBonus)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />

      {loading
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <Grid container spacing={2}>
            <Grid item xs={12} md={12} lg={12}>
              <Card elevation={0}>
                <CardHeader title={t('bonusDetails')} />
                <Box className='card-table-box fix-height'>
                  <TableContainer component={Paper} style={{ boxShadow: 'none' }}>
                    {bonusDetails && (
                      <Table
                        size='small'
                        aria-label='a dense table'
                      >
                        <TableBody>
                          <TableRow>
                            <TableCell variant='head'>{t('id')}</TableCell>
                            <TableCell>{bonusDetails.id}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('actioneeId')}</TableCell>
                            <TableCell>{bonusDetails.actioneeId}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('wageringMultiplier')}</TableCell>
                            <TableCell>{bonusDetails.wageringMultiplier}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('firstDepositReturn')}</TableCell>
                            <TableCell>{bonusDetails.bonusPercent.deposit1}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('secondDepositReturn')}</TableCell>
                            <TableCell>{bonusDetails.bonusPercent.deposit2}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('thirdDepositReturn')}</TableCell>
                            <TableCell>{bonusDetails.bonusPercent.deposit3}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('bonusType')}</TableCell>
                            <TableCell>{bonusDetails.bonusType}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('currencyCode')}</TableCell>
                            <TableCell>{bonusDetails.currencyCode}</TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell variant='head'>{t('status')}</TableCell>
                            <TableCell>
                              {bonusDetails.active ? 'Active' : 'In-Active'}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('daysToClear')}</TableCell>
                            <TableCell>{bonusDetails.daysToClear}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('maxDepositBonusAmount')}</TableCell>
                            <TableCell>{bonusDetails.maxDepositBonusAmount}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('minDeposit')}</TableCell>
                            <TableCell>{bonusDetails.minDeposit}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('promotionTitle')}</TableCell>
                            <TableCell>{bonusDetails.promotionTitle}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('description')}</TableCell>
                            <TableCell style={{ maxWidth: '50px' }}>{bonusDetails.description}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('termsAndConditions')}</TableCell>
                            <TableCell style={{ maxWidth: '50px' }}>{bonusDetails.termsAndConditions}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('createdAt')}</TableCell>
                            <TableCell>
                              {moment(bonusDetails.createdAt).format(
                                'MMM D, YYYY HH:mm (UTC)'
                              )}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('updatedAt')}</TableCell>
                            <TableCell>
                              {moment(bonusDetails.updatedAt).format(
                                'MMM D, YYYY HH:mm (UTC)'
                              )}
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>{t('actions')}</TableCell>
                            <TableCell>
                              <CustomButton
                                size='small'
                                onClick={() => {
                                  navigate(`/bonus/deposit/${bonusId}/edit`, {
                                    state: bonusDetails
                                  })
                                }}
                                style={{
                                  backgroundColor: '#308ed1',
                                  borderColor: '#308ed1',
                                  color: '#FFFFFF'
                                }}
                              >
                                {t('Edit')}
                              </CustomButton>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    )}
                  </TableContainer>
                </Box>
              </Card>
            </Grid>
          </Grid>
          )}
    </>
  )
}

export default DepositBonusDetails
