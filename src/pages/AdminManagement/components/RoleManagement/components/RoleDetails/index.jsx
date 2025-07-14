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
import { useRolesDetailController } from './controller/useRolesDetailsController'
import AppLoader from 'components/ui-kit/AppLoader/index'

const RoleDetails = () => {
  const { t, id, navigate, roleDetail, roleDetailLoading } =
    useRolesDetailController()
  return (
    <>
      <PageHeader
        titleText='Roles'
        subHeader={`Roles/${id}/view`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.roleManagement)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />

      {roleDetailLoading
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <Grid container spacing={2}>
            <Grid item xs={12} md={12} lg={6}>
              <Card elevation={0}>
                <CardHeader title='Role details' />
                {roleDetail && (
                  <div style={{ margin: '0 15px 10px' }}>
                    <Table
                      sx={{ minWidth: 650 }}
                      size='small'
                      aria-label='a dense table'
                    >
                      <TableBody>
                        <TableRow>
                          <TableCell variant='head'>Id</TableCell>
                          <TableCell>{roleDetail.id}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Name</TableCell>
                          <TableCell>{roleDetail.name}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Operator</TableCell>
                          <TableCell>{roleDetail.operator}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Role Type</TableCell>
                          <TableCell>{roleDetail.roleType}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Updated At</TableCell>
                          <TableCell>
                            {moment(roleDetail.updatedAt).format(
                              'MMM D, YYYY HH:mm (UTC)'
                            )}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Created At</TableCell>
                          <TableCell>
                            {moment(roleDetail.createdAt).format(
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
                                navigate(`/roles/${id}/edit`, {
                                  state: roleDetail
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
            <Grid item xs={12} md={12} lg={6}>
              <Card elevation={0}>
                <CardHeader title='Permissions' />
                {roleDetail && (
                  <div style={{ margin: '0 15px 10px' }}>
                    <Table
                      sx={{ minWidth: 650 }}
                      size='small'
                      aria-label='a dense table'
                    >
                      <TableBody>
                        {Object.keys(roleDetail.permission).map((key) => (
                          <TableRow key={key}>
                            <TableCell variant='head'>{key}</TableCell>
                            {roleDetail.permission[key].map((permission) => (
                              <TableCell key={PERMISSION_LABEL[permission]}>
                                {PERMISSION_LABEL[permission]}
                              </TableCell>
                            ))}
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
    </>
  )
}

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))

export default RoleDetails
