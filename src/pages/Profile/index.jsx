import { Grid } from '@mui/material'
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded'
import VisibilityIcon from '@mui/icons-material/Visibility'
import { LOADER_TYPE } from 'utils/constants'
import AppLoader from 'components/ui-kit/AppLoader'
import EditIcon from '@mui/icons-material/Edit'
import { useProfileController } from './controller/useProfileController'
import {
  RootContainer,
  StyledPaper,
  StyledCustomTypography,
  StyledProfileGridItem,
  StyledIconButton
} from './styles'
import ChangeInfoForm from './components/ChangeInfoForm/index'
import ProfileInfo from './components/ProfileInfo/index'

const Profile = () => {
  const {
    handleSubmit,
    values,
    handleChange,
    errors,
    t,
    edit,
    handleToggleEdit,
    adminUserDetails,
    loading
  } =
    useProfileController()

  return (
    <RootContainer>
      <StyledPaper elevation={3}>
        {
          loading
            ? (
              <AppLoader variant={LOADER_TYPE.SCALE} />
              )
            : (
              <div style={{ position: 'relative' }}>
                <StyledIconButton
                  onClick={handleToggleEdit}
                  color='primary'
                  aria-label='upload picture'
                  component='span'
                >
                  {edit ? <VisibilityIcon id='view-details' /> : <EditIcon id='edit-details' />}
                </StyledIconButton>
                <Grid
                  container
                  spacing={3}
                  sx={{ maxWidth: '760px' }}
                >
                  <StyledProfileGridItem item xs={12} md={4}>
                    <div style={{ width: '100%' }}>
                      <StyledCustomTypography
                        value={t('profile')}
                        variant='h5'
                      />
                    </div>
                    <AccountCircleRoundedIcon sx={{ fontSize: '8rem' }} />
                  </StyledProfileGridItem>
                  <Grid item xs={12} md={8}>
                    {
                      edit
                        ? (
                          <ChangeInfoForm
                            t={t}
                            values={values}
                            handleChange={handleChange}
                            errors={errors}
                            adminUserDetails={adminUserDetails}
                            handleSubmit={handleSubmit}
                            loading={loading}
                          />
                          )
                        : (
                          <ProfileInfo
                            t={t}
                            adminUserDetails={adminUserDetails}
                            handleSubmit={handleSubmit}
                          />
                          )
                    }
                  </Grid>
                </Grid>
              </div>
              )
        }
      </StyledPaper>
    </RootContainer>
  )
}

export default Profile
