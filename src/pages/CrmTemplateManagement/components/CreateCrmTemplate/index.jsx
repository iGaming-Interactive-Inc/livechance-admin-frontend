import { Card } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useCreateCrmTemplateController } from './controller/useCreateCrmTemplateController'
import CodeEditor from 'components/molecules/CodeEditor'
import { safeStringify } from 'utils/common-function/index'

const CreateCrmTemplate = () => {
  const {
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
    setRequiredKeyData
  } = useCreateCrmTemplateController()

  return (
    <>
      <PageHeader
        titleText='Crm Template'
        subHeader='CrmTemplate / New'
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.crmTemplate) }}>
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

      </Card>
    </>
  )
}

export default CreateCrmTemplate
