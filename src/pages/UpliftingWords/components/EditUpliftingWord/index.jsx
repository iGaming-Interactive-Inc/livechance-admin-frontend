import { DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import { LOADER_TYPE } from 'utils/constants/index'
import { useUpdateUpliftingWordController } from './controller/useUpdateUpliftingWordController'

const EditUpliftingWord = ({
  selectedWord,
  showEditWordDetailDialog,
  closeEditWordDetailDialog
}) => {
  const {
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading
  } = useUpdateUpliftingWordController(selectedWord, closeEditWordDetailDialog)

  return (
    <CustomDialog
      dialogOpen={showEditWordDetailDialog}
      handleDialogClose={closeEditWordDetailDialog}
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
        Edit Uplifting Word
        <IconButton
          aria-label='close'
          onClick={closeEditWordDetailDialog}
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
        <form>
          <CustomTextField
            label={t('word')}
            placeholder={t('word')}
            variant='outlined'
            disabled
            fullWidth
            id='word'
            name='word'
            value={selectedWord.word}
          />

          <CustomTextField
            label={t('multipliers')}
            placeholder={t('multipliers')}
            variant='outlined'
            name='multipliers'
            id='multipliers'
            type='number'
            value={values.multipliers}
            onChange={handleChange}
            error={errors.multipliers}
            helperText={errors.multipliers}
            enablevalidation={Boolean(values.multipliers || errors.multipliers)}
          />
        </form>

      </DialogContent>

      <DialogActions
        sx={{
          justifyContent: 'center',
          marginBottom: '15px'
        }}
      >
        <CustomButton
          variant='outlined'
          onClick={closeEditWordDetailDialog}
        >
          <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Close')} />
        </CustomButton>

        <CustomButton
          variant='contained'
          disabled={Object.keys(errors).length > 0 || selectedWord.multipliers === values.multipliers || loading}
          onClick={handleSubmit}
        >
          {
            loading
              ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
              : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
          }
        </CustomButton>

      </DialogActions>
    </CustomDialog>
  )
}

export default EditUpliftingWord
