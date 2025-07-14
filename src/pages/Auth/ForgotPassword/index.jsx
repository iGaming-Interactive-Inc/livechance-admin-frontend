import { Grid } from '@mui/material'
import { ReactComponent as Login1Icon } from 'assets/images/login1.svg'
import { ReactComponent as LoginBg2Icon } from 'assets/images/loginBg2.svg'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { LOADER_TYPE } from 'utils/constants'
import { LoginContainer, LoginIconContainer, RootLoginContainer, WelcomeTextContainer } from './styles'
import { useForgotPasswordController } from './controller/useForgotPasswordController'
import AppLoader from 'components/ui-kit/AppLoader'
import { ROUTE_PATHS } from 'utils/constants/index'
import { Link } from 'react-router-dom'

const ForgotPassword = () => {
  const { t, loading, handleSubmit, values, handleChange, errors } = useForgotPasswordController()

  return (
    <Grid container>
      <Grid item xs={12} lg={6} sx={{ position: 'relative' }}>
        <RootLoginContainer>
          <LoginContainer>
            <CustomTypography
              value={t('Forgot Password')}
              variant='h3'
              sx={{
                fontWeight: 'bold'
              }}
            />
            <br />
            <CustomTextField
              sx={{ marginBottom: '20px', width: '450px' }}
              label={t('email')}
              placeholder={t('Please enter your email')}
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
            <CustomButton
              variant='contained'
              disabled={errors.email || !values.email.length}
              onClick={handleSubmit}
              sx={{ backgroundColor: '#1e293b' }}
            >
              {
                loading
                  ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
              }
            </CustomButton>
            <Link
              to={ROUTE_PATHS.login}
              style={{
                textDecoration: 'none',
                textAlign: 'center',
                marginTop: '15px'
              }}
            >
              <CustomTypography
                value={t('< Back to login')}
                sx={{ fontSize: 16, fontWeight: 'bold' }}
              />
            </Link>
          </LoginContainer>
        </RootLoginContainer>

        <LoginIconContainer>
          <Login1Icon style={{ height: '100%', width: '100%' }} />
        </LoginIconContainer>
      </Grid>
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          display: { xs: 'none', lg: 'block' },
          position: 'relative'
        }}
      >
        <WelcomeTextContainer>
          <CustomTypography
            variant='h2'
            align='center'
            value={t('WelcomeToOurCommunity')}
            sx={{ color: (theme) => theme.colors.white, padding: '20px' }}
          />
        </WelcomeTextContainer>

        <LoginIconContainer>
          <LoginBg2Icon style={{ height: '100%', width: '100%' }} />
        </LoginIconContainer>
      </Grid>
    </Grid>
  )
}

export default ForgotPassword
