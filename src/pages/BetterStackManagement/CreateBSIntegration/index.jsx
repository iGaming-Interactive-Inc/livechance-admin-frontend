import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { useCreateBSIntegrationController } from './controller/useCreateBSIntegrationController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import CustomSelect from 'components/ui-kit/Select/index'

const CreateBSIntegration = () => {
  const { t, navigate, loading, handleSubmit, values, handleChange, errors, monitorTypeItems, checkFrequencyItems } =
    useCreateBSIntegrationController()

  return (
    <>
      <PageHeader
        titleText={t('betterStack')}
        subHeader={t('createBetterStackIntegration')}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.listBSIntegration)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <Grid container spacing={3} sx={{ margin: '20px' }}>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('teamName')}
              placeholder={t('teamName')}
              variant='outlined'
              fullWidth
              id='teamName'
              name='teamName'
              value={values.teamName}
              onChange={handleChange}
              error={errors.teamName}
              helperText={errors.teamName}
              enablevalidation={Boolean(values.teamName || errors.teamName)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('name')}
              placeholder={t('pronounceableName')}
              variant='outlined'
              fullWidth
              id='pronounceable_name'
              name='pronounceable_name'
              value={values.pronounceable_name}
              onChange={handleChange}
              error={errors.pronounceable_name}
              helperText={errors.pronounceable_name}
              enablevalidation={Boolean(values.pronounceable_name || errors.pronounceable_name)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomTextField
              label={t('url')}
              placeholder={t('url')}
              variant='outlined'
              fullWidth
              id='url'
              name='url'
              value={values.url}
              onChange={handleChange}
              error={errors.url}
              helperText={errors.url}
              enablevalidation={Boolean(values.url || errors.url)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomSelect
              label={t('monitorType')}
              placeholder={t('monitorType')}
              variant='outlined'
              fullWidth
              id='monitor_type'
              name='monitor_type'
              items={monitorTypeItems}
              value={values.monitor_type}
              onChange={handleChange}
              error={errors.monitor_type}
              helperText={errors.monitor_type}
              enablevalidation={Boolean(values.monitor_type || errors.monitor_type)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <CustomSelect
              label={t('checkFrequency')}
              placeholder={t('checkFrequency')}
              variant='outlined'
              fullWidth
              id='check_frequency'
              name='check_frequency'
              items={checkFrequencyItems}
              value={values.check_frequency}
              onChange={handleChange}
              error={errors.check_frequency}
              helperText={errors.check_frequency}
              enablevalidation={Boolean(values.check_frequency || errors.check_frequency)}
            />
          </Grid>
          <Grid md={6} lg={6} xs={12} item>
            <FormGroup sx={{ display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='email'
                    name='email'
                    checked={values.email}
                    onChange={handleChange}
                  />
                }
                label={t('email')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    id='sms'
                    name='sms'
                    checked={values.sms}
                    onChange={handleChange}
                  />
                }
                label={t('sms')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    id='call'
                    name='call'
                    checked={values.call}
                    onChange={handleChange}
                  />
                }
                label={t('call')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    id='push'
                    name='push'
                    checked={values.push}
                    onChange={handleChange}
                  />
                }
                label={t('push')}
              />
            </FormGroup>
          </Grid>
          <Grid md={12} lg={12} xs={12} item>
            <CustomButton
              id='create_betterstack_monitoring'
              variant='contained'
              disabled={Object.keys(errors).length > 0 || loading}
              onClick={handleSubmit}
            >
              {loading
                ? (
                  <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  )
                : (
                  <CustomTypography
                    sx={{ fontWeight: 'bold' }}
                    value={t('Submit')}
                  />
                  )}
            </CustomButton>
          </Grid>
        </Grid>
      </Card>
    </>
  )
}

export default CreateBSIntegration
