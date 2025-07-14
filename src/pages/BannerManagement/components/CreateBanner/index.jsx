import { Grid, Card, FormGroup, FormControlLabel, Checkbox, FormHelperText, Input, Select, InputLabel, MenuItem } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useCreateBannerController } from './controller/useCreateBannerController'
import LabelContainer from 'components/ui-kit/LabelContainer/index'

const CreateBanner = () => {
  const { t, navigate, loading, handleSubmit, setFieldValue, values, handleChange, errors, bannerTypes } = useCreateBannerController()

  return (
    <>
      <PageHeader
        titleText='Banners'
        subHeader='Banner / New'
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.banners) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Grid container>
        <Grid md={12} lg={6} item>
          <Card>
            <FormContainer>
              <CustomTextField
                label={t('name')}
                placeholder={t('name')}
                variant='outlined'
                fullWidth
                id='name'
                name='name'
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                helperText={errors.name}
                enablevalidation={Boolean(values.name || errors.name)}
              />
              {/* <CustomTextField
                label={t('bannerType')}
                placeholder={t('bannerType')}
                variant='outlined'
                fullWidth
                id='bannerType'
                name='bannerType'
                value={values.bannerType}
                onChange={handleChange}
                error={errors.bannerType}
                helperText={errors.bannerType}
                enablevalidation={Boolean(values.bannerType || errors.bannerType)}
              /> */}
              <Grid md={11} lg={11} xs={12} item>

                <InputLabel id='demo-simple-select-label'>{t('bannerType')}</InputLabel>
                <Select
                  label={t('bannerType')}
                  placeholder={t('bannerType')}
                  variant='outlined'
                  fullWidth
                  id='bannerType'
                  name='bannerType'
                  value={values.bannerType}
                  onChange={handleChange}
                  error={errors.bannerType}
                  helperText={errors.bannerType}
                  enablevalidation={Boolean(values.bannerType || errors.bannerType)}
                  required
                >
                  {bannerTypes.map((type) => (
                    <MenuItem key={type.id} value={type.name}>
                      {type.name}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              <CustomTextField
                label={t('redirectUrl')}
                placeholder={t('redirectUrl')}
                variant='outlined'
                name='redirectUrl'
                id='redirectUrl'
                value={values.redirectUrl}
                onChange={handleChange}
                error={errors.redirectUrl}
                helperText={errors.redirectUrl}
                enablevalidation={Boolean(values.redirectUrl || errors.redirectUrl)}
              />
              <LabelContainer height='60px' label={t('bannerImage') + ' (Recommended Image resolution 3673 × 1208 px)'} required>
                <Input
                  id='upload-file'
                  title='image'
                  name='file'
                  sx={{ paddingTop: 0 }}
                  disableUnderline
                  type='file'
                  onChange={(event) => {
                    setFieldValue('file', event.currentTarget.files[0])
                  }}
                />
              </LabelContainer>
              <FormHelperText sx={{ margin: '3px 14px 0' }} error={errors.file}>
                {errors.file}
              </FormHelperText>
              {values?.file && (
                <img
                  alt='not found'
                  width='75px'
                  src={URL.createObjectURL(values.file)}
                />
              )}

              <LabelContainer height='60px' label='Mobile Banner (Recommended Image resolution 594 × 449 px)' required>
                <Input
                  id='upload-mobile-file'
                  title='image'
                  name='mobileFile'
                  sx={{ paddingTop: 0 }}
                  disableUnderline
                  type='file'
                  onChange={(event) => {
                    setFieldValue('mobileFile', event.currentTarget.files[0])
                  }}
                />
              </LabelContainer>
              <FormHelperText sx={{ margin: '3px 14px 0' }} error={errors.mobileFile}>
                {errors.mobileFile}
              </FormHelperText>
              {values?.mobileFile && (
                <img
                  alt='not found'
                  width='75px'
                  src={URL.createObjectURL(values.mobileFile)}
                />
              )}

              <FormGroup sx={{ display: 'block' }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      id='enabled'
                      name='enabled'
                      checked={values.enabled}
                      onChange={handleChange}
                    />
                  }
                  label='Active'
                />
              </FormGroup>

              {/* <FormGroup sx={{ display: 'block' }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      id='isMobile'
                      name='isMobile'
                      checked={values.isMobile}
                      onChange={handleChange}
                    />
                  }
                  label='Is Mobile'
                />
              </FormGroup> */}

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
            </FormContainer>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default CreateBanner
