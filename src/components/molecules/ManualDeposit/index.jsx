import { DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import { LOADER_TYPE } from 'utils/constants/index'

const ManualDeposit = ({
  t,
  amount,
  setAmount,
  depositLoading,
  depositAmountHandler,
  openManualDepositDialog,
  setOpenManualDepositDialog
}) => (
  <CustomDialog
    dialogOpen={openManualDepositDialog}
    handleDialogClose={() => { setOpenManualDepositDialog(false) }}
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
      Manual Deposit
      <IconButton
        aria-label='close'
        onClick={() => setOpenManualDepositDialog(false)}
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

      <CustomTextField
        label={t('Enter Amount')}
        variant='outlined'
        fullWidth
        id='amount'
        name='amount'
        type='number'
        value={amount}
        sx={{ textAlign: 'center' }}
        onChange={(e) => {
          setAmount(e.target.value)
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
        size='medium'
        variant='contained'
        disabled={amount <= 0 || depositLoading}
        onClick={depositAmountHandler}
      >
        {
          depositLoading
            ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
            : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
        }
      </CustomButton>
    </DialogActions>
  </CustomDialog>
)

export default ManualDeposit
