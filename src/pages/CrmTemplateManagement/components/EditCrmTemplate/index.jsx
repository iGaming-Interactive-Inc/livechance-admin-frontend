import {
  Card,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import { useEditCrmTemplateController } from './controller/useEditCrmTemplateController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { safeStringify } from 'utils/common-function/index'
import CodeEditor from 'components/molecules/CodeEditor/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const EditCrmTemplate = () => {
  const {
    state,
    t,
    navigate,
    loading,
    handleSubmit,
    values,
    handleChange,
    errors,
    template,
    setTemplate,
    requiredKeyData,
    setRequiredKeyData,
    email,
    setEmail,
    showMailDialog,
    setShowMailDialog,
    sendMailLoading,
    sendPreview
  } = useEditCrmTemplateController()

  return (
    <>
      <PageHeader
        titleText='Crm'
        subHeader={`Crm / ${state.id} / Edit`}
        action={
          <CustomButton
            variant='contained' size='small' onClick={() => {
              navigate(ROUTE_PATHS.crmTemplate)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card sx={{ padding: '40px' }}>
        <FormContainer>
          <CustomTextField
            label={t('category')}
            placeholder={t('category')}
            variant='outlined'
            disabled
            fullWidth
            id='category'
            name='category'
            value={values.category}
            onChange={handleChange}
            error={errors.category}
            helperText={errors.category}
            enablevalidation={Boolean(values.category || errors.category)}
          />
          <CustomTextField
            label={t('subject')}
            placeholder={t('subject')}
            variant='outlined'
            name='subject'
            id='subject'
            value={values.subject}
            onChange={handleChange}
            error={errors.subject}
            helperText={errors.subject}
            enablevalidation={Boolean(values.subject || errors.subject)}
          />
        </FormContainer>

        <CodeEditor
          dynamicData={safeStringify(requiredKeyData, null, 2)}
          HTML={template}
          initial='HTML'
          mobileQuery={800}
          height='80vh'
          setTemplate={setTemplate}
          themeTransitionSpeed={150}
          setRequiredKeyData={setRequiredKeyData}
        />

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

        <CustomButton
          variant='contained'
          sx={{ marginLeft: '20px' }}
          onClick={() => setShowMailDialog(true)}
        >
          <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Test Preview')} />
        </CustomButton>

        <CustomDialog
          dialogOpen={showMailDialog}
          handleDialogClose={() => { setShowMailDialog(false) }}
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
            Test Mail Preview
            <IconButton
              aria-label='close'
              onClick={() => setShowMailDialog(false)}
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
              label={t('Enter email')}
              variant='outlined'
              fullWidth
              type='email'
              value={email}
              onChange={(e) => { setEmail(e.target.value) }}
            />
            <span style={{ fontSize: '13px', width: '90%', color: '#6e6d6d' }}>
              Note: Please make sure you have written all the dynamic keys in code editor test data section
            </span>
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
              disabled={!email || sendMailLoading}
              onClick={sendPreview}
            >
              {
                sendMailLoading
                  ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Send')} />
              }
            </CustomButton>
          </DialogActions>
        </CustomDialog>
      </Card>
    </>
  )
}

export default EditCrmTemplate
