import { v4 as uuidv4 } from 'uuid'
import { Grid, Card, Input, MenuItem } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FontDropdown, FormContainer, SingleFieldContainer } from './styles'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { FONT_LIST, LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useEditThemeSettingController } from './controller/useEditThemeSettingController'

const fontOptions = FONT_LIST.map(font => ({
  id: uuidv4(),
  label: font,
  value: font
}))

const EditThemeSetting = () => {
  const {
    t,
    state,
    navigate,
    loading,
    handleSubmit,
    setFieldValue,
    values,
    handleChange,
    errors
  } = useEditThemeSettingController()

  return (
    <>
      <PageHeader
        titleText='Theme Settings'
        subHeader={`Theme Settings / ${state.id} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.themeSettings) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Grid container>
        <Grid md={12} lg={6} item>
          <Card>
            <FormContainer>
              <CustomTextField
                label={t('themeName')}
                placeholder={t('themeName')}
                variant='outlined'
                fullWidth
                id='themeName'
                name='themeName'
                sx={{ width: '400px' }}
                value={values.themeName}
                onChange={handleChange}
                error={errors.themeName}
                helperText={errors.themeName}
                enablevalidation={Boolean(values.themeName || errors.themeName)}
              />

              <CustomTypography
                variant='h6'
                value={t('mainLayout')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('backgroundColor')}
                />
                <div>
                  <Input
                    title='backgroundColor'
                    name='backgroundColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.backgroundColor}
                    onChange={(event) => {
                      setFieldValue('backgroundColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('borderColor')}
                />
                <div>
                  <Input
                    title='borderColor'
                    name='borderColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.borderColor}
                    onChange={(event) => {
                      setFieldValue('borderColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>

              <CustomTypography
                variant='h6'
                value={t('headingText')}
              />

              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('fontFamily')}
                />
                <div>
                  <FontDropdown
                    value={values.headerFont}
                    onChange={(event) => {
                      setFieldValue('headerFont', event.target.value)
                    }}
                  >
                    {
                      fontOptions.map(option => (
                        <MenuItem
                          key={option.id}
                          value={option.value}
                        >
                          <span style={{ fontFamily: option.value }}>
                            {option.label}
                          </span>
                        </MenuItem>
                      ))
                    }
                  </FontDropdown>
                </div>
              </SingleFieldContainer>

              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('fontColor')}
                />
                <div>
                  <Input
                    title='headerFontColor'
                    name='headerFontColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.headerFontColor}
                    onChange={(event) => {
                      setFieldValue('headerFontColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>

              <CustomTypography
                variant='h6'
                value={t('subContentText')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('fontFamily')}
                />
                <div>
                  <FontDropdown
                    value={values.contentFont}
                    onChange={(event) => {
                      setFieldValue('contentFont', event.target.value)
                    }}
                  >
                    {
                      fontOptions.map(option => (
                        <MenuItem
                          key={option.id}
                          value={option.value}
                        >
                          <span style={{ fontFamily: option.value }}>
                            {option.label}
                          </span>
                        </MenuItem>
                      ))
                    }
                  </FontDropdown>
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('fontColor')}
                />
                <div>
                  <Input
                    title='contentFontColor'
                    name='contentFontColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.contentFontColor}
                    onChange={(event) => {
                      setFieldValue('contentFontColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>

              <CustomTypography
                variant='h6'
                value={t('buttonStyle')}
              />
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('fontFamily')}
                />
                <div>
                  <FontDropdown
                    value={values.buttonFont}
                    onChange={(event) => {
                      setFieldValue('buttonFont', event.target.value)
                    }}
                  >
                    {
                      fontOptions.map(option => (
                        <MenuItem
                          key={option.id}
                          value={option.value}
                        >
                          <span style={{ fontFamily: option.value }}>
                            {option.label}
                          </span>
                        </MenuItem>
                      ))
                    }
                  </FontDropdown>
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('fontColor')}
                />
                <div>
                  <Input
                    title='buttonFontColor'
                    name='buttonFontColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.buttonFontColor}
                    onChange={(event) => {
                      setFieldValue('buttonFontColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('backgroundColor')}
                />
                <div>
                  <Input
                    title='buttonBackgroundColor'
                    name='buttonBackgroundColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.buttonBackgroundColor}
                    onChange={(event) => {
                      setFieldValue('buttonBackgroundColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>
              <SingleFieldContainer>
                <CustomTypography
                  variant='subtitle1'
                  value={t('hoverColor')}
                />
                <div>
                  <Input
                    title='buttonBackgroundHoverColor'
                    name='buttonBackgroundHoverColor'
                    sx={{ width: '150px' }}
                    disableUnderline
                    type='color'
                    value={values.buttonBackgroundHoverColor}
                    onChange={(event) => {
                      setFieldValue('buttonBackgroundHoverColor', event.target.value)
                    }}
                  />
                </div>
              </SingleFieldContainer>

              <CustomButton
                variant='contained'
                disabled={Object.keys(errors).length > 0 || loading}
                onClick={handleSubmit}
              >
                {
                  loading
                    ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                    : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('update')} />
                }
              </CustomButton>
            </FormContainer>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default EditThemeSetting
