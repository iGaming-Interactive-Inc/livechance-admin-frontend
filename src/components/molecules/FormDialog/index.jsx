import PropTypes from 'prop-types'
import { DialogTitle, DialogContent, DialogActions } from '@mui/material'
import CustomButton from 'components/ui-kit/Button'
import AppLoader from 'components/ui-kit/AppLoader'
import CustomTypography from 'components/ui-kit/Typography'
import { LOADER_TYPE } from 'utils/constants'
import { DialogFooter } from './styles'

const FormDialog = ({
  heading,
  handleClose,
  errors,
  handleSubmit,
  loading,
  buttonText,
  children
}) => {
  return (
    <>
      <DialogTitle
        id='alert-dialog-title' sx={{
          textAlign: 'center',
          fontSize: '30px'
        }}
      >
        {heading}
      </DialogTitle>
      <DialogContent>
        {children}
        <DialogActions>
          <DialogFooter>
            <CustomButton
              id='close-action'
              sx={{
                marginBottom: '20px'
              }}
              onClick={handleClose}
            >
              <CustomTypography
                sx={{ fontWeight: 'bold' }}
                value='Cancel'
              />
            </CustomButton>
            <CustomButton
              variant='contained'
              id='confirm-action'
              disabled={Object.keys(errors).length !== 0}
              sx={{
                marginBottom: '20px',
                marginLeft: '20px'
              }}
              onClick={handleSubmit}
            >
              {loading
                ? (
                  <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  )
                : (
                  <CustomTypography
                    sx={{ fontWeight: 'bold' }}
                    value={buttonText}
                  />
                  )}
            </CustomButton>
          </DialogFooter>
        </DialogActions>
      </DialogContent>
    </>
  )
}

FormDialog.defaultProps = {
  heading: 'Heading',
  handleClose: () => { },
  errors: {},
  handleSubmit: () => { },
  loading: false,
  buttonText: 'Add'
}

FormDialog.propTypes = {
  heading: PropTypes.string.isRequired,
  handleClose: PropTypes.func.isRequired,
  errors: PropTypes.object.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  buttonText: PropTypes.string
}

export default FormDialog
