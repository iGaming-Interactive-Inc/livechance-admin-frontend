import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox
  , FormHelperText, Input, InputLabel
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { useEditCategoryController } from './controller/useEditCategoryController'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const EditCategory = () => {
  const {
    state,
    navigate,
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading,
    setFieldValue,
    fileError,
    fileValidation
  } = useEditCategoryController()

  return (
    <>
      <PageHeader
        titleText={t('categories')}
        subHeader={`Categories / ${state.id} / Edit`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.gameCategories)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card sx={{ p: 2 }}>
        <Grid container spacing={2}>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('gameCategory')}
              placeholder={t('gameCategory')}
              variant='outlined'
              fullWidth
              id='gameCategory'
              name='gameCategory'
              value={values.gameCategory}
              onChange={handleChange}
              error={errors.gameCategory}
              helperText={errors.gameCategory}
              enablevalidation={Boolean(values.gameCategory || errors.gameCategory)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label='Category Type'
              placeholder='Category Type'
              variant='outlined'
              fullWidth
              id='type'
              name='type'
              value={values.type}
              onChange={handleChange}
              error={errors.type}
              helperText={errors.type}
              enablevalidation={Boolean(values.type || errors.type)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <InputLabel>{t('uploadImage')} </InputLabel>
            <Input
              id='asset-upload-file'
              title='image'
              name='file'
              sx={{ paddingTop: 0 }}
              disableUnderline
              type='file'
              onChange={fileValidation}
            />
            <FormHelperText
              sx={{ margin: '3px 0 0' }}
              error={Boolean(fileError)}
            >
              {fileError}
            </FormHelperText>
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <FormGroup sx={{ display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='status'
                    name='status'
                    checked={values.status}
                    onChange={(e) => {
                      setFieldValue('status', e.target.checked)
                    }}
                  />
                }
                label='Active'
              />
            </FormGroup>
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <FormGroup sx={{ display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='isVisible'
                    name='isVisible'
                    checked={values.isVisible}
                    onChange={(e) => {
                      setFieldValue('isVisible', e.target.checked)
                    }}
                  />
                }
                label={t('isVisible')}
              />
            </FormGroup>
          </Grid>
          <Grid xs={12} sm={12} md={12} lg={12} mt={2} item>
            <CustomButton
              id='edit_category_button'
              variant='contained'
              disabled={Object.keys(errors).length > 0 || loading || Boolean(fileError)}
              onClick={handleSubmit}
              className='form-btn'
            >
              {loading
                ? (
                  <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  )
                : (
                  <>{t('Submit')}</>
                  )}
            </CustomButton>
          </Grid>
        </Grid>
      </Card>
    </>
  )
}

export default EditCategory
