import PropTypes from 'prop-types'
import { StyledIconButton } from 'components/layout/Header/styles'
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined'

const Notification = ({ showNotification }) => {
  return (
    <StyledIconButton onClick={showNotification}>
      <NotificationsActiveOutlinedIcon />

    </StyledIconButton>
  )
}

export default Notification

Notification.propTypes = {
  showNotification: PropTypes.func.isRequired
}
