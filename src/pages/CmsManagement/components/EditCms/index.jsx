import { Card } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import { useEditCmsController } from './controller/useEditCmsController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { safeStringify } from 'utils/common-function/index'
import CodeEditor from 'components/molecules/CodeEditor/index'

const EditCms = () => {
  const {
    cmsId,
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
  } = useEditCmsController()

  return (
    <>
      <PageHeader
        titleText='Cms'
        subHeader={`Cms / ${cmsId} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.cms) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Card sx={{ padding: '40px' }}>
        <FormContainer>
          <CustomTextField
            label={t('title')}
            placeholder={t('title')}
            variant='outlined'
            fullWidth
            id='title'
            name='title'
            value={values.title}
            onChange={handleChange}
            error={errors.title}
            helperText={errors.title}
            enablevalidation={Boolean(values.title || errors.title)}
          />
          <CustomTextField
            label={t('slug')}
            placeholder={t('slug')}
            variant='outlined'
            name='slug'
            id='slug'
            value={values.slug}
            onChange={handleChange}
            error={errors.slug}
            helperText={errors.slug}
            enablevalidation={Boolean(values.slug || errors.slug)}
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

export default EditCms
