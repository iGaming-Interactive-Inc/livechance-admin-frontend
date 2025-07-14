import PropTypes from 'prop-types'
import { Grid } from '@mui/material'
import { StyledGridItem } from 'pages/Profile/styles'
import InfoElement from '../InfoElement'
import MultiFactorAuthentication from 'pages/MultiFactorAuthentication/index'

const ProfileInfo = ({
  t,
  adminUserDetails
}) => {
  return (
    <Grid container spacing={3}>
      <StyledGridItem item xs={12}>
        <InfoElement
          label={t('firstName')}
          value={adminUserDetails ? adminUserDetails.firstName : ''}
        />
      </StyledGridItem>
      <StyledGridItem item xs={12}>
        <InfoElement
          label={t('lastName')}
          value={adminUserDetails ? adminUserDetails.lastName : ''}
        />
      </StyledGridItem>
      <StyledGridItem
        item xs={12}
      >
        <InfoElement
          label={t('email')}
          value={adminUserDetails ? adminUserDetails.email : ''}
        />
      </StyledGridItem>

      <StyledGridItem
        item xs={12}
      >
        <MultiFactorAuthentication />
      </StyledGridItem>
    </Grid>
  )
}

ProfileInfo.propTypes = {
  t: PropTypes.func,
  adminUserDetails: PropTypes.object
}

export default ProfileInfo
