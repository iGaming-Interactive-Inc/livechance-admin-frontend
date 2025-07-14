import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useCreateAdminController } from './controller/useCreateAdminController'

const CreateAdmin = () => {
  const {
    t,
    navigate,
    loading,
    roles,
    handleSubmit,
    values,
    handleChange,
    errors
  } = useCreateAdminController()

  return (
    <>
      <PageHeader
        titleText='Admins'
        subHeader='Admin / New'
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
      <Card>
        <Grid container spacing={2} sx={{ margin: '20px' }}>
          <Grid md={6} lg={6} xs={12} item>
            {/* <FormContainer> */}
            <CustomTextField
              label={t('email')}
              placeholder={t('email')}
              variant='outlined'
              fullWidth
              id='email'
              name='email'
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              helperText={errors.email}
              enablevalidation={Boolean(values.email || errors.email)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('password')}
              type='password'
              placeholder={t('password')}
              variant='outlined'
              name='password'
              id='password'
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              helperText={errors.password}
              enablevalidation={Boolean(values.password || errors.password)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('firstName')}
              placeholder={t('firstname')}
              variant='outlined'
              fullWidth
              id='firstName'
              name='firstName'
              value={values.firstName}
              onChange={handleChange}
              error={errors.firstName}
              helperText={errors.firstName}
              enablevalidation={Boolean(values.firstName || errors.firstName)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('username')}
              placeholder={t('username')}
              variant='outlined'
              fullWidth
              id='userName'
              name='userName'
              value={values.userName}
              onChange={handleChange}
              error={errors.userName}
              helperText={errors.userName}
              enablevalidation={Boolean(values.userName || errors.userName)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('lastName')}
              placeholder={t('lastName')}
              variant='outlined'
              fullWidth
              id='lastName'
              name='lastName'
              value={values.lastName}
              onChange={handleChange}
              error={errors.lastName}
              helperText={errors.lastName}
              enablevalidation={Boolean(values.lastName || errors.lastName)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('phone')}
              placeholder={t('phone')}
              variant='outlined'
              fullWidth
              id='phone'
              name='phone'
              type='number'
              required={false}
              value={values.phone}
              onChange={handleChange}
              error={errors.phone}
              helperText={errors.phone}
              enablevalidation={Boolean(values.phone || errors.phone)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <InputLabel id='demo-simple-select-label'>Role Id</InputLabel>
            <Select
              id='adminRoleId'
              name='adminRoleId'
              required
              value={values.adminRoleId}
              onChange={handleChange}
              labeltype='filter'
              label='Role Type'
            >
              {roles.map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <FormGroup sx={{ display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='active'
                    name='active'
                    checked={values.active}
                    onChange={handleChange}
                  />
                }
                label='Active'
              />
            </FormGroup>
          </Grid>
          <Grid md={12} lg={12} xs={12} item>
            <CustomButton
              id='login_button'
              variant='contained'
              disabled={Object.keys(errors).length > 0 || loading}
              onClick={handleSubmit}
            >
              {loading
                ? (
                  <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  )
                : (
                  <CustomTypography
                    sx={{ fontWeight: 'bold' }}
                    value={t('Submit')}
                  />
                  )}
            </CustomButton>
            {/* </FormContainer> */}
          </Grid>
        </Grid>
      </Card>
      {/* </Grid> */}
    </>
  )
}

export default CreateAdmin
