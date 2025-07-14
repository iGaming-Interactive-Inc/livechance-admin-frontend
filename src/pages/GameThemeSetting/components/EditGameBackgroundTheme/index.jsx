import {
  Grid,
  Card,
  Input,
  FormHelperText,
  Divider,
  Checkbox,
  FormControlLabel,
  FormGroup
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer, SingleFieldContainer } from './styles'
import {
  useEditGameBackgroundController
} from './controller/useEditGameBackgroundController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const EditGameBackgroundTheme = () => {
  const { state, navigate, values, t, setFieldValue, handleSubmit, errors, loading } =
    useEditGameBackgroundController()

  return (
    <>
      <PageHeader
        titleText='Game Background Theme'
        subHeader={`Background/${state.id}/Edit`}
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
                value={t('Background Files')}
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
                      setFieldValue('backgroundImageFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.backgroundImageFile}>
                    {errors.backgroundImageFile}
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
                      setFieldValue('backgroundAnimationFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.backgroundAnimationFile}>
                    {errors.backgroundAnimationFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

              <Divider />

              <CustomTypography
                variant='h6'
                value={t('Loading Bar Files')}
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
                      setFieldValue('loadingBarImageFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.loadingBarImageFile}>
                    {errors.loadingBarImageFile}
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
                      setFieldValue('loadingBarAnimationFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.loadingBarAnimationFile}>
                    {errors.loadingBarAnimationFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

              <Divider />

              <CustomTypography
                variant='h6'
                value={t('Game Logo')}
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
                      setFieldValue('gameLogoFile', event.currentTarget.files[0])
                    }}
                  />
                  <FormHelperText sx={{ marginBottom: '5px' }} error={errors.gameLogoFile}>
                    {errors.gameLogoFile}
                  </FormHelperText>
                </div>
              </SingleFieldContainer>

              <Divider />

              <CustomTypography
                variant='h6'
                value={t('Colors')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Graph Color')}
                />
                <div>
                  <Input
                    title='graphColor'
                    name='graphColor'
                    sx={{ width: '140px' }}
                    disableUnderline
                    type='color'
                    value={values.graphColor}
                    onChange={(event) => {
                      setFieldValue('graphColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Blast Color')}
                />
                <div>
                  <Input
                    title='blastColor'
                    name='blastColor'
                    value={values.blastColor}
                    sx={{ width: '140px' }}
                    disableUnderline
                    type='color'
                    onChange={(event) => {
                      setFieldValue('blastColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('Axis Color')}
                />
                <div>
                  <Input
                    title='axisColor'
                    name='axisColor'
                    value={values.axisColor}
                    sx={{ width: '140px' }}
                    disableUnderline
                    type='color'
                    onChange={(event) => {
                      setFieldValue('axisColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>

              <Divider />

              <FormGroup sx={{ display: 'block' }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      id='isGraphEnable'
                      name='isGraphEnable'
                      checked={values.isGraphEnable}
                      onChange={(e) => {
                        setFieldValue('isGraphEnable', e.target.checked)
                      }}
                    />
                  }
                  label='isGraphEnable'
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

export default EditGameBackgroundTheme
