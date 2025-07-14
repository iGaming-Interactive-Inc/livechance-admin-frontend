import { Grid, Card, FormGroup, FormControlLabel, Checkbox } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import { useCreateInfluencerController } from './controller/useCreateInfluencerController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const CreateInfluencer = () => {
  const { t, navigate, loading, handleSubmit, values, handleChange, errors } = useCreateInfluencerController()

  return (
    <>
      <PageHeader
        titleText='Influencers'
        subHeader='Player / New'
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.influencers) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Grid container>
        <Grid md={12} lg={6} item>
          <Card>
            <FormContainer>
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

              <CustomButton
                id='login_button'
                variant='contained'
                disabled={Object.keys(errors).length > 0 || loading}
                onClick={handleSubmit}
              >
                {
                  loading
                    ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                    : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
                }
              </CustomButton>
            </FormContainer>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default CreateInfluencer
