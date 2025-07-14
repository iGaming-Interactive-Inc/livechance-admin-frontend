import moment from 'moment'
import { styled, Table, TableCell, TableRow, TableHead, TableBody, Grid, Card, CardHeader } from '@mui/material'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import ManualDeposit from 'components/molecules/ManualDeposit'
import CustomButton from 'components/ui-kit/Button/index'
import { useInfluencerDetails } from './controller/useInfluencerDetails'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const InfluencerDetails = () => {
  const {
    t,
    userId,
    navigate,
    playerDetail,
    playerDetailLoading,
    remove2FAHandler,
    handleDialogClose,
    openDialog,
    setOpenDialog,
    amount,
    setAmount,
    setSelectedWallet,
    depositLoading,
    depositAmountHandler,
    openManualDepositDialog,
    setOpenManualDepositDialog
  } = useInfluencerDetails()

  return (
    <>
      <PageHeader
        titleText='Influencers'
        subHeader={`Player / ${userId} / view`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.influencers) }}>
            {t('back')}
          </CustomButton>
        }
      />

      {
        playerDetailLoading
          ? (
            <StyledLoaderDiv>
              <AppLoader variant={LOADER_TYPE.SCALE} />
            </StyledLoaderDiv>
            )
          : (
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card elevation={0}>
                  <CardHeader title='Player details' />
                  {playerDetail &&
                    <div style={{ margin: '0 15px 10px' }}>
                      <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
                        <TableBody>
                          <TableRow>
                            <TableCell variant='head'>Id</TableCell>
                            <TableCell>{playerDetail.id}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Username</TableCell>
                            <TableCell>{playerDetail.userName}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Email</TableCell>
                            <TableCell>{playerDetail.email}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Email Verified</TableCell>
                            <TableCell>{playerDetail.emailVerified ? 'Yes' : 'No'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Full Name</TableCell>
                            <TableCell>{[playerDetail.firstName, playerDetail.lastName].filter(Boolean).join(' ')}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Phone Number</TableCell>
                            <TableCell>{playerDetail.phone}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Blockchain Address</TableCell>
                            <TableCell>{playerDetail.ethereumAddress || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Status</TableCell>
                            <TableCell>{playerDetail.active ? 'Active' : 'In-Active'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>MFA</TableCell>
                            <TableCell>{playerDetail.twoFactorEnabled ? 'Active' : 'In-Active'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Created At</TableCell>
                            <TableCell>{moment(playerDetail.createdAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Updated At</TableCell>
                            <TableCell>{moment(playerDetail.updatedAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Actions</TableCell>
                            <TableCell>
                              <CustomButton
                                size='small'
                                onClick={() => {
                                  navigate(`${ROUTE_PATHS.influencers}/${userId}/edit`, { state: playerDetail })
                                }}
                              >
                                {t('Edit')}
                              </CustomButton>

                              {
                                playerDetail.twoFactorEnabled &&
                                  <CustomButton
                                    size='small'
                                    sx={{ marginLeft: '10px' }}
                                    onClick={() => { setOpenDialog(true) }}
                                  >
                                    {t('Remove MFA')}
                                  </CustomButton>
                              }

                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>}
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card elevation={0}>
                  <CardHeader title='Wallets' />

                  {playerDetail &&
                    <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
                      <TableHead>
                        <TableRow>
                          <TableCell>Currency</TableCell>
                          <TableCell>Amount</TableCell>
                          <TableCell>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {playerDetail.wallets.map(wallet => (
                          <TableRow key={wallet.id}>
                            <TableCell>{wallet.currency.name}</TableCell>
                            <TableCell>{parseFloat(wallet.amount).toFixed(6)}</TableCell>
                            <TableCell>
                              <CustomButton
                                size='small'
                                onClick={() => {
                                  setSelectedWallet(wallet.id)
                                  setOpenManualDepositDialog(true)
                                }}
                              >
                                {t('Add money')}
                              </CustomButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>}
                </Card>
              </Grid>
            </Grid>
            )
      }
      <CustomDialog
        dialogOpen={openDialog}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={remove2FAHandler}
        title='Remove MFA'
        subContent='Are you sure you want to remove MFA of this player ?'
        buttonFirstString={t('cancel')}
        buttonSecondString={t('Remove')}
      />

      <ManualDeposit
        t={t}
        amount={amount}
        setAmount={setAmount}
        depositLoading={depositLoading}
        depositAmountHandler={depositAmountHandler}
        openManualDepositDialog={openManualDepositDialog}
        setOpenManualDepositDialog={setOpenManualDepositDialog}
      />
    </>
  )
}

export default InfluencerDetails

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))
