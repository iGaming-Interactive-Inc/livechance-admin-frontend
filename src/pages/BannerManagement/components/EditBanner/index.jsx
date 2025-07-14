import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox
  , Input, FormHelperText, InputLabel, Select, MenuItem
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import { useEditBannerController } from './controller/useEditBannerController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import LabelContainer from 'components/ui-kit/LabelContainer/index'

const EditBanner = () => {
  const { state, navigate, t, setFieldValue, handleSubmit, values, handleChange, errors, loading, bannerTypes } =
  useEditBannerController()

  return (
    <>
      <PageHeader
        titleText='Banners'
        subHeader={`Banners / ${state.id} / Edit`}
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
              <LabelContainer height='60px' label={t('bannerImage') + ' (Recommended Image resolution 3673 × 1208 px)'}>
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
              {(values?.file || state?.imageUrl) && (
                <img
                  alt='not found'
                  width='75px'
                  src={values?.file ? URL.createObjectURL(values?.file) : state.imageUrl}
                />
              )}

              <LabelContainer height='60px' label='Mobile Banner (Recommended Image resolution 594 × 449 px)'>
                <Input
                  id='upload-file'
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
              {(values?.mobileFile || state?.mobileImageUrl) && (
                <img
                  alt='not found'
                  width='75px'
                  src={values?.mobileFile ? URL.createObjectURL(values?.mobileFile) : state.mobileImageUrl}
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

              <CustomButton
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
            </FormContainer>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default EditBanner
