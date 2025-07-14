import { useSelector } from 'react-redux'
import CustomButton from 'components/ui-kit/Button'
import CustomTextField from 'components/ui-kit/TextField'
import { LOADER_TYPE } from 'utils/constants'
import CustomTypography from 'components/ui-kit/Typography'
import AppLoader from 'components/ui-kit/AppLoader'
import { updatePassword } from 'redux-thunk/thunk/auth'
import { useChangePasswordController } from './controller/useChangePasswordController'
import { ChangePasswordRootContainer, StyledGrid, StyledPaper } from './styles'

const ChangePassword = () => {
  const { t, handleSubmit, values, handleChange, errors } =
    useChangePasswordController({ updatePassword })

  const updatePasswordLoading = useSelector(state => state.loader.submitButtonLoader)

  return (
    <ChangePasswordRootContainer>
      <StyledPaper elevation={3}>
        <form>
          <StyledGrid container spacing={3}>
            <CustomTextField
              id='currentPassword'
              name='currentPassword'
              value={values.currentPassword}
              onChange={handleChange}
              error={errors.currentPassword}
              helperText={errors.currentPassword}
              enablevalidation={Boolean(
                values.currentPassword || errors.currentPassword
              )}
              type='password'
              sx={{ marginBottom: '20px' }}
              label={t('currentPassword')}
            />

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
              sx={{ margin: '10px 0' }}
              disabled={Object.keys(errors).length !== 0}
              onClick={handleSubmit}
              type='submit'
              id='change_password'
              variant='contained'
            >
              {updatePasswordLoading
                ? (
                  <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  )
                : (
                  <CustomTypography
                    sx={{ fontWeight: 'bold' }}
                    value={t('changePassword')}
                  />
                  )}
            </CustomButton>
          </StyledGrid>
        </form>
      </StyledPaper>
    </ChangePasswordRootContainer>
  )
}

export default ChangePassword
