import { DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomDateTimePicker from 'components/ui-kit/DateTimePicker'
import AutoCompleteField from 'components/ui-kit/AutoCompleteField'
import { LOADER_TYPE } from 'utils/constants/index'
import { useScheduleMailController } from './controller/useScheduleMailController'

const ScheduleMail = ({
  selectedCrm,
  showScheduleMailDialog,
  closeScheduleMailDialog
}) => {
  const {
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    touched,
    loading,
    setFieldValue,
    usersCategorySelectionOptions,
    handleUserCategoryChange
  } = useScheduleMailController(selectedCrm, closeScheduleMailDialog)

  return (
    <CustomDialog
      dialogOpen={showScheduleMailDialog}
      handleDialogClose={closeScheduleMailDialog}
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
        Schedule Mail
        <IconButton
          aria-label='close'
          onClick={closeScheduleMailDialog}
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
            label={t('subject')}
            placeholder={t('subject')}
            variant='outlined'
            disabled
            fullWidth
            id='subject'
            name='subject'
            value={selectedCrm.subject}
            // error={errors.crmId}
            // helperText={errors.crmId}
            // enablevalidation={Boolean(values.crmId || errors.crmId)}
          />
          <AutoCompleteField
            name='userCategory'
            id='userCategory'
            menuItems={usersCategorySelectionOptions}
            label={t('userCategory')}
            value={values.userCategory}
            onHandleChange={handleUserCategoryChange}
            handleChange={handleChange}
            error={touched.userCategory && errors.userCategory}
            helperText={touched.userCategory && errors.userCategory}
            enablevalidation={Boolean(
              values.userCategory || errors.userCategory
            )}
          />
          <CustomDateTimePicker
            label={t('scheduledAt')}
            value={values.scheduledAt}
            disablePast
            closeOnSelect
            ampm={false}
            onChange={(value) => {
              setFieldValue('scheduledAt', value)
            }}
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
          onClick={closeScheduleMailDialog}
        >
          <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Close')} />
        </CustomButton>

        <CustomButton
          variant='contained'
          disabled={Object.keys(errors).length > 0 || loading}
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

export default ScheduleMail
