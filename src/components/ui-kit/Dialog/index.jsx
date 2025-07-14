import PropTypes from 'prop-types'
import ReactDOM from 'react-dom'
import { Dialog, DialogContent, DialogContentText, DialogTitle, IconButton } from '@mui/material'
import { notificationRoot } from 'assets/dom/domNodes'
import CustomButton from 'components/ui-kit/Button'
import { StyledDialogActions } from './styles'
import AppLoader from '../AppLoader/index'
import { LOADER_TYPE } from 'utils/constants/index'
import CustomTypography from '../Typography/index'
import CloseIcon from '@mui/icons-material/Close'

export const DialogComponent = ({
  dialogOpen,
  handleDialogClose,
  handleAgreeConfirm,
  title,
  subContent,
  children,
  buttonFirstString,
  buttonSecondString,
  fullWidth,
  maxWidth,
  fullScreen,
  agreeButtonLoading,
  disableSecondButton
}) => {
  return (
    <Dialog
      open={dialogOpen}
      onClose={handleDialogClose}
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      fullScreen={fullScreen}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '12px'
        }
      }}
    >
      {!children
        ? (
          <>
            <DialogTitle id='alert-dialog-title'>{title}</DialogTitle>
            <IconButton
              aria-label='close'
              onClick={handleDialogClose}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: (theme) => theme.palette.grey[500]
              }}
            >
              <CloseIcon />
            </IconButton>
            <DialogContent>
              <DialogContentText id='alert-dialog-description'>
                {subContent}
              </DialogContentText>
            </DialogContent>
            <StyledDialogActions>
              <CustomButton onClick={handleDialogClose} id='cancel-action'>
                {buttonFirstString}
              </CustomButton>
              <CustomButton variant='contained' id='confirm-action' onClick={handleAgreeConfirm} disabled={disableSecondButton}>
                {agreeButtonLoading
                  ? (
                    <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                    )
                  : (
                    <CustomTypography
                      value={buttonSecondString}
                    />
                    )}
              </CustomButton>
            </StyledDialogActions>
          </>
          )
        : (
            children
          )}
    </Dialog>
  )
}

const CustomDialog = ({
  dialogOpen,
  handleDialogClose,
  handleAgreeConfirm,
  title,
  subContent,
  children,
  buttonFirstString,
  buttonSecondString,
  fullWidth,
  maxWidth,
  fullScreen,
  agreeButtonLoading,
  disableSecondButton
}) => {
  return notificationRoot
    ? (
        ReactDOM.createPortal(
          <DialogComponent
            dialogOpen={dialogOpen}
            handleDialogClose={handleDialogClose}
            handleAgreeConfirm={handleAgreeConfirm}
            title={title}
            subContent={subContent}
            buttonFirstString={buttonFirstString}
            buttonSecondString={buttonSecondString}
            fullWidth={fullWidth}
            maxWidth={maxWidth}
            fullScreen={fullScreen}
            agreeButtonLoading={agreeButtonLoading}
            disableSecondButton={disableSecondButton}
          >
            {children}
          </DialogComponent>,
          notificationRoot
        )
      )
    : (
      <></>
      )
}

export default CustomDialog

CustomDialog.defaultProps = {
  dialogOpen: false,
  handleDialogClose: () => {},
  handleAgreeConfirm: () => {},
  title: '',
  subContent: '',
  buttonFirstString: 'Cancel',
  buttonSecondString: 'Okay',
  fullWidth: true,
  maxWidth: 'xs',
  fullScreen: false,
  agreeButtonLoading: false
}

CustomDialog.propTypes = {
  dialogOpen: PropTypes.bool.isRequired,
  handleDialogClose: PropTypes.func,
  handleAgreeConfirm: PropTypes.func,
  title: PropTypes.string,
  subContent: PropTypes.string,
  buttonFirstString: PropTypes.string,
  buttonSecondString: PropTypes.string,
  Child: PropTypes.element,
  fullWidth: PropTypes.bool,
  agreeButtonLoading: PropTypes.bool,
  maxWidth: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
  fullScreen: PropTypes.bool
}
