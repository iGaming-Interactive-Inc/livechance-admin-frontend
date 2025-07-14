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
import { LOADER_TYPE, ROUTE_PATHS, PERMISSION_LABEL } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomButton from 'components/ui-kit/Button/index'
import { useAdminDetails } from './controller/useAdminDetails'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const AdminDetails = () => {
  const {
    t,
    adminId,
    navigate,
    adminDetail,
    adminDetailLoading,
    remove2FAHandler,
    handleDialogClose,
    openDialog,
    setOpenDialog
  } = useAdminDetails()
  return (
    <>
      <PageHeader
        titleText='Admin'
        subHeader={`Admin/${adminId}/view`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.admins)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />

      {adminDetailLoading
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <Grid container spacing={2}>
            <Grid item xs={12} md={12} lg={6}>
              <Card elevation={0}>
                <CardHeader title='Admin details' />
                {adminDetail && (
                  <div style={{ margin: '0 15px 10px' }}>
                    <Table
                      sx={{ minWidth: 650 }}
                      size='small'
                      aria-label='a dense table'
                    >
                      <TableBody>
                        <TableRow>
                          <TableCell variant='head'>Id</TableCell>
                          <TableCell>{adminDetail.id}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Email</TableCell>
                          <TableCell>{adminDetail.email}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Username</TableCell>
                          <TableCell>{adminDetail.userName}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Full Name</TableCell>
                          <TableCell>
                            {[adminDetail.firstName, adminDetail.lastName]
                              .filter(Boolean)
                              .join(' ')}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Phone Number</TableCell>
                          <TableCell>{adminDetail.phone}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Status</TableCell>
                          <TableCell>
                            {adminDetail.active ? 'Active' : 'In-Active'}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Role Name</TableCell>
                          <TableCell>{adminDetail.role.name}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Role Type</TableCell>
                          <TableCell>{adminDetail.role.roleType}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>MFA</TableCell>
                          <TableCell>
                            {adminDetail.twoFactorEnabled
                              ? 'Active'
                              : 'In-Active'}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Created At</TableCell>
                          <TableCell>
                            {moment(adminDetail.createdAt).format(
                              'MMM D, YYYY HH:mm (UTC)'
                            )}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Updated At</TableCell>
                          <TableCell>
                            {moment(adminDetail.updatedAt).format(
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
                                navigate(`/admins/${adminId}/edit`, {
                                  state: adminDetail
                                })
                              }}
                            >
                              {t('Edit')}
                            </CustomButton>

                            {adminDetail.twoFactorEnabled && (
                              <CustomButton
                                size='small'
                                sx={{ marginLeft: '10px' }}
                                onClick={() => {
                                  setOpenDialog(true)
                                }}
                              >
                                {t('Remove MFA')}
                              </CustomButton>
                            )}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Card>
            </Grid>
            <Grid item xs={12} md={12} lg={6}>
              <Card elevation={0}>
                <CardHeader title='Permissions' />
                {adminDetail && (
                  <div style={{ margin: '0 15px 10px' }}>
                    <Table
                      sx={{ minWidth: 650 }}
                      size='small'
                      aria-label='a dense table'
                    >
                      <TableBody>
                        {Object.keys(adminDetail.role.permission).map((key) => (
                          <TableRow key={key}>
                            <TableCell variant='head'>{key}</TableCell>
                            {adminDetail.role.permission[key].map(
                              (permission) => (
                                <TableCell key={PERMISSION_LABEL[permission]}>
                                  {PERMISSION_LABEL[permission]}
                                </TableCell>
                              )
                            )}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Card>
            </Grid>
          </Grid>
          )}
      <CustomDialog
        dialogOpen={openDialog}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={remove2FAHandler}
        title='Remove MFA'
        subContent='Are you sure you want to remove MFA of this admin ?'
        buttonFirstString={t('cancel')}
        buttonSecondString={t('Remove')}
      />
    </>
  )
}

export default AdminDetails

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))
