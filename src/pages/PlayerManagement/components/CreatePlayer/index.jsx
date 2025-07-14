import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { useCreatePlayerController } from './controller/useCreatePlayerController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const CreatePlayer = () => {
  const { t, navigate, loading, handleSubmit, values, handleChange, errors } =
    useCreatePlayerController()

  return (
    <>
      <PageHeader
        titleText='Players'
        subHeader='Users / New'
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.users)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <Grid container spacing={3} sx={{ margin: '20px' }}>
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
              required={false}
              value={values.firstName}
              onChange={handleChange}
              error={errors.firstName}
              helperText={errors.firstName}
              enablevalidation={Boolean(values.firstName || errors.firstName)}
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
              required={false}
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
              <FormControlLabel
                control={
                  <Checkbox
                    id='emailVerified'
                    name='emailVerified'
                    checked={values.emailVerified}
                    onChange={handleChange}
                  />
                }
                label='Email Verified'
              />
            </FormGroup>
          </Grid>
          <Grid md={12} lg={12} xs={12} item>
            <CustomButton
              id='create_player_button'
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
          </Grid>
        </Grid>
      </Card>
    </>
  )
}

export default CreatePlayer
