import PropTypes from 'prop-types'
import { Box, Divider } from '@mui/material'
import { DrawerHeader, StyledDrawer } from './styles'
import CustomTypography from 'components/ui-kit/Typography/index'

const AppDrawer = ({ children, openDrawer, handleDrawer, text }) => {
  return (
    <StyledDrawer
      anchor='left'
      variant='persistent'
      open={openDrawer}
    >
      <Box>
        <DrawerHeader>
          <img
            style={{ width: '200px', margin: '15px auto' }}
            src='/images/after_hours_logo.png' alt='logo'
          />
          <CustomTypography
            sx={{ textAlign: 'center' }}
            variant='h6'
            value={text}
          />
        </DrawerHeader>
      </Box>
      <Divider sx={{ borderColor: 'white', margin: '10px 0px' }} light />
      <Box sx={{ overflow: 'auto' }}>
        {children}
      </Box>
    </StyledDrawer>
  )
}

export default AppDrawer

AppDrawer.defaultProps = {
  openDrawer: true,
  handleDrawer: () => { },
  text: 'Default'
}

AppDrawer.propTypes = {
  openDrawer: PropTypes.bool.isRequired,
  handleDrawer: PropTypes.func.isRequired,
  children: PropTypes.element.isRequired,
  text: PropTypes.string.isRequired
}
