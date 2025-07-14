import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useEditOtherBonusController } from './controller/useEditOtherBonusesController'

const EditOtherBonus = () => {
  const {
    state,
    navigate,
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading,
    setFieldValue
  } = useEditOtherBonusController()

  return (
    <>
      <PageHeader
        titleText={t('otherBonus')}
        subHeader={`Registration Bonus / ${state.id} / Edit`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.otherBonus)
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
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('bonusAmount')}
              placeholder={t('bonusAmount')}
              variant='outlined'
              fullWidth
              id='joiningBonusAmount'
              name='joiningBonusAmount'
              type='number'
              value={values.joiningBonusAmount}
              onChange={handleChange}
              error={errors.joiningBonusAmount}
              helperText={errors.joiningBonusAmount}
              enablevalidation={Boolean(values.joiningBonusAmount || errors.joiningBonusAmount)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('daysToClear')}
              placeholder={t('daysToClear')}
              variant='outlined'
              fullWidth
              id='daysToClear'
              name='daysToClear'
              type='number'
              value={values.daysToClear}
              onChange={handleChange}
              error={errors.daysToClear}
              helperText={errors.daysToClear}
              enablevalidation={Boolean(values.daysToClear || errors.daysToClear)}
            />
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          <Grid xs={12} sm={12} md={6} lg={6} item>
            <CustomTextField
              label={t('description')}
              placeholder={t('description')}
              variant='outlined'
              fullWidth
              id='description'
              name='description'
              value={values.description}
              onChange={handleChange}
              error={errors.description}
              helperText={errors.description}
              enablevalidation={Boolean(values.description || errors.description)}
            />
          </Grid>
          <Grid xs={12} sm={12} md={6} lg={6} item>
            <CustomTextField
              label={t('termsAndConditions')}
              placeholder={t('termsAndConditions')}
              variant='outlined'
              fullWidth
              id='termsAndConditions'
              name='termsAndConditions'
              value={values.termsAndConditions}
              onChange={handleChange}
              error={errors.termsAndConditions}
              helperText={errors.termsAndConditions}
              enablevalidation={Boolean(values.termsAndConditions || errors.termsAndConditions)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('claimedCount')}
              placeholder={t('claimedCount')}
              variant='outlined'
              fullWidth
              id='claimedCount'
              name='claimedCount'
              value={values.claimedCount}
              onChange={handleChange}
              error={errors.claimedCount}
              helperText={errors.claimedCount}
              enablevalidation={Boolean(values.claimedCount || errors.claimedCount)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <FormGroup sx={{ display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='active'
                    name='active'
                    checked={values.active}
                    onChange={(e) => {
                      setFieldValue('active', e.target.checked)
                    }}
                  />
                }
                label='Active'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    id='visibleInPromotions'
                    name='visibleInPromotions'
                    checked={values.visibleInPromotions}
                    onChange={(e) => {
                      setFieldValue('visibleInPromotions', e.target.checked)
                    }}
                  />
                }
                label={t('visibleInPromotions')}
              />
            </FormGroup>
          </Grid>
          <Grid xs={12} sm={12} md={12} lg={12} mt={2} item>
            <CustomButton
              id='edit_registration_bonus'
              variant='contained'
              disabled={Object.keys(errors).length > 0 || loading}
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

export default EditOtherBonus
