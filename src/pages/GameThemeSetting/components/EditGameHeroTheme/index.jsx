import { Grid, Card, Input, FormHelperText, Divider } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer, SingleFieldContainer } from './styles'
import { useEditGameHeroThemeController } from './controller/useEditGameHeroThemeController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const EditGameHeroTheme = () => {
  const { state, navigate, t, setFieldValue, handleSubmit, errors, loading } =
    useEditGameHeroThemeController()

  return (
    <>
      <PageHeader
        titleText='Game Hero Theme'
        subHeader={`Heroes / ${state.id} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.gameThemeSettings) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Grid container>
        <Grid lg={12} xl={6} item>
          <Card>
            <FormContainer>
              <CustomTypography
                variant='h6'
                value={t('Hero Files')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Image File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroImageFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroImageFile}>
                    {errors.heroImageFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Animation File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroAnimationFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroAnimationFile}>
                    {errors.heroAnimationFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

              <Divider />

              <CustomTypography
                variant='h6'
                value={t('Hero Blast Files')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Image File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroBlastImageFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroBlastImageFile}>
                    {errors.heroBlastImageFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Animation File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroBlastAnimationFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroBlastAnimationFile}>
                    {errors.heroBlastAnimationFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

              <Divider />

              <CustomTypography
                variant='h6'
                value={t('Hero Loading Files')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Image File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroLoadingImageFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroLoadingImageFile}>
                    {errors.heroLoadingImageFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Animation File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroLoadingAnimationFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroLoadingAnimationFile}>
                    {errors.heroLoadingAnimationFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

              <Divider />

              <CustomTypography
                variant='h6'
                value={t('Hero Flying Files')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Image File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroFlyingImageFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroFlyingImageFile}>
                    {errors.heroFlyingImageFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Animation File')}
                />
                <div>
                  <Input
                    id='upload-file'
                    title='image'
                    name='file'
                    sx={{ paddingTop: 0 }}
                    disableUnderline
                    type='file'
                    onChange={(event) => {
                      setFieldValue('heroFlyingAnimationFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.heroFlyingAnimationFile}>
                    {errors.heroFlyingAnimationFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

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

              <div style={{ marginTop: 10 }}>
                <strong>Note :</strong>
                <li>
                  Image files should be in png/jpg format.
                </li>
                <li>
                  Animation files should be in json format.
                </li>
              </div>
            </FormContainer>

          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default EditGameHeroTheme
