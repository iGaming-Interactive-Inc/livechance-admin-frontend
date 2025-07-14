import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CustomButton from 'components/ui-kit/Button'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomTypography from 'components/ui-kit/Typography'
import AppLoader from 'components/ui-kit/AppLoader'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import { useMultiFactorAuthenticationController } from './controller/useMultiFactorAuthenticationController'
import { FormGroup, FormControlLabel, Checkbox, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { deactivateMFA, generateQr, verifyTwoFactorToken } from 'redux-thunk/thunk/admin'
import CustomDialog from 'components/ui-kit/Dialog/index'
import { LOADER_TYPE } from 'utils/constants/index'

const MultiFactorAuthentication = () => {
  const dispatch = useDispatch()
  const { t } = useMultiFactorAuthenticationController()
  const [checked, setChecked] = useState(false)
  const [showDeactivateModal, setShowDeactivateModal] = useState(false)
  const [otp, setOtp] = useState('')
  const [showDialog, setShowDialog] = useState(false)
  const { qrDetails } = useSelector(state => state.auth)
  const { adminUserDetails } = useSelector(state => state.auth)
  const loading = useSelector(state => state.loader.submitButtonLoader)

  useEffect(() => {
    if (adminUserDetails) {
      setChecked(adminUserDetails.twoFactorEnabled)
    }
  }, [adminUserDetails])

  const enableTwoFactor = () => {
    dispatch(verifyTwoFactorToken({
      otp: Number(otp),
      closeQrDialog: () => {
        setShowDialog(false)
      }
    }))
  }

  const deactivateTwoFactorAuth = () => {
    dispatch(deactivateMFA({
      adminId: adminUserDetails.id,
      closeDialog: () => {
        setShowDeactivateModal(false)
      }
    }))
  }

  const handleChange = (e) => {
    const value = e.target.checked
    if (value) {
      dispatch(generateQr({ openQrDialog: () => setShowDialog(true) }))
    } else {
      setShowDeactivateModal(true)
    }
  }

  return (
    <>
      <CustomTypography value='Multi factor authentication' sx={{ color: (theme) => theme.colors.grey500 }} variant='subtitle2' />
      <FormGroup sx={{ display: 'block' }}>
        <FormControlLabel
          sx={{ fontWeight: 'bold', fontSize: '15px' }}
          control={<Checkbox checked={checked} onChange={handleChange} />}
          label={<CustomTypography value='Enable 2FA' variant='h6' />}

        />
      </FormGroup>

      <CustomDialog
        dialogOpen={showDialog}
        handleDialogClose={() => { setShowDialog(false) }}
        fullWidth
        maxWidth='sm'
      >
        <DialogTitle
          id='alert-dialog-title'
          sx={{
            textAlign: 'center',
            fontSize: '30px'
          }}
        >
          Scan QR Code
          <IconButton
            aria-label='close'
            onClick={() => setShowDialog(false)}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500]
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            display: 'grid',
            justifyItems: 'center',
            padding: '5px 25px'
          }}
        >
          {qrDetails && <img height='200px' width='200px' src={qrDetails?.dataURL} alt='qr_code' />}

          <CustomTextField
            label={t('enterOTP')}
            variant='outlined'
            fullWidth
            id='otp'
            name='otp'
            type='number'
            value={otp}
            sx={{ letterSpacing: '10px' }}
            onChange={(e) => {
              const value = e.target.value
              String(value).length <= 6 && setOtp(value)
            }}
          />
        </DialogContent>

        <DialogActions
          sx={{
            justifyContent: 'center',
            marginBottom: '15px'
          }}
        >
          <CustomButton
            size='small'
            variant='contained'
            disabled={otp.length !== 6}
            onClick={enableTwoFactor}
          >
            {
              loading
                ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
            }
          </CustomButton>
        </DialogActions>
      </CustomDialog>

      <CustomDialog
        dialogOpen={showDeactivateModal}
        handleDialogClose={() => { setShowDeactivateModal(false) }}
        handleAgreeConfirm={deactivateTwoFactorAuth}
        title='Deactivate 2FA'
        subContent='Are you sure, you want to disable 2FA ??'
        buttonFirstString={t('Cancel')}
        buttonSecondString={t('Disable')}
      />
    </>
  )
}

export default MultiFactorAuthentication
