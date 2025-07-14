import { Grid } from '@mui/material'
import { ReactComponent as Login1Icon } from 'assets/images/login1.svg'
import { ReactComponent as LoginBg2Icon } from 'assets/images/loginBg2.svg'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { LOADER_TYPE } from 'utils/constants'
import { LoginContainer, LoginIconContainer, RootLoginContainer, WelcomeTextContainer } from './styles'
import AppLoader from 'components/ui-kit/AppLoader'
import { useResetPasswordController } from './controller/useResetPasswordController'
import { Link } from 'react-router-dom'
import { ROUTE_PATHS } from 'utils/constants/index'

const ResetPassword = () => {
  const { t, loading, handleSubmit, values, handleChange, errors } = useResetPasswordController()

  return (
    <Grid container>
      <Grid item xs={12} lg={6} sx={{ position: 'relative' }}>
        <RootLoginContainer>
          <LoginContainer>
            <CustomTypography
              value={t('Reset Password')}
              variant='h4'
              sx={{
                fontWeight: 'bold'
              }}
            />
            <br />
            <CustomTextField
              id='newPassword'
              name='newPassword'
              value={values.newPassword}
              onChange={handleChange}
              error={errors.newPassword}
              helperText={errors.newPassword}
              enablevalidation={Boolean(
                values.newPassword || errors.newPassword
              )}
              type='password'
              sx={{ marginBottom: '20px' }}
              label={t('newPassword')}
            />
            <CustomTextField
              id='confirmPassword'
              name='confirmPassword'
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              helperText={errors.confirmPassword}
              enablevalidation={Boolean(
                values.confirmPassword || errors.confirmPassword
              )}
              type='password'
              sx={{ marginBottom: '20px' }}
              label={t('confirmPassword')}
            />
            <CustomButton
              variant='contained'
              disabled={Object.keys(errors).length !== 0}
              onClick={handleSubmit}
              sx={{ backgroundColor: '#1e293b', width: '320px' }}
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
                value={t('Go to login page')}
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

export default ResetPassword
