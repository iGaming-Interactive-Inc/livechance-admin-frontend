import moment from 'moment'
import {
  styled,
  Table,
  TableCell,
  TableBody,
  TableRow,
  Grid,
  Card,
  CardHeader
} from '@mui/material'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomButton from 'components/ui-kit/Button/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { useRegistrationBonusDetailsController } from './controller/useRegistrationBonusDetailsController'

const RegistrationBonusDetails = () => {
  const {
    t,
    bonusId,
    navigate,
    bonusDetails,
    loading
  } = useRegistrationBonusDetailsController()
  return (
    <>
      <PageHeader
        titleText='Bonus'
        subHeader={`Bonus/${bonusId}/view`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.registrationBonus)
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
                <CardHeader title='Bonus details' />
                {bonusDetails && (
                  <div style={{ margin: '0 15px 10px' }}>
                    <Table
                      sx={{ minWidth: 650 }}
                      size='small'
                      aria-label='a dense table'
                    >
                      <TableBody>
                        <TableRow>
                          <TableCell variant='head'>{t('id')}</TableCell>
                          <TableCell>{bonusDetails.id}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Actionee Id</TableCell>
                          <TableCell>{bonusDetails.actioneeId}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Wagering Multiplier</TableCell>
                          <TableCell>{bonusDetails.wageringMultiplier}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Bonu Type</TableCell>
                          <TableCell>{bonusDetails.bonusType}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Currency Code</TableCell>
                          <TableCell>{bonusDetails.currencyCode}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell variant='head'>Status</TableCell>
                          <TableCell>
                            {bonusDetails.active ? 'Active' : 'In-Active'}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>{t('visibleInPromotions')}</TableCell>
                          <TableCell>
                            {bonusDetails.visibleInPromotions ? 'Active' : 'In-Active'}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Days To Clear</TableCell>
                          <TableCell>{bonusDetails.daysToClear}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Promotion Title</TableCell>
                          <TableCell>{bonusDetails.promotionTitle}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Description</TableCell>
                          <TableCell style={{ maxWidth: '50px' }}>{bonusDetails.description}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Terms And Conditions</TableCell>
                          <TableCell style={{ maxWidth: '50px' }}>{bonusDetails.termsAndConditions}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Created At</TableCell>
                          <TableCell>
                            {moment(bonusDetails.createdAt).format(
                              'MMM D, YYYY HH:mm (UTC)'
                            )}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Updated At</TableCell>
                          <TableCell>
                            {moment(bonusDetails.updatedAt).format(
                              'MMM D, YYYY HH:mm (UTC)'
                            )}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Actions</TableCell>
                          <TableCell>
                            <CustomButton
                              size='small'
                              onClick={() => {
                                navigate(`/bonus/registration/${bonusId}/edit`, {
                                  state: bonusDetails
                                })
                              }}
                            >
                              {t('Edit')}
                            </CustomButton>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Card>
            </Grid>
          </Grid>
          )}
    </>
  )
}

export default RegistrationBonusDetails

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))
