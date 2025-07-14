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
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useEditRegistrationBonus } from './controller/useEditRegistrationBonus'

const EditRegistrationBonus = () => {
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
  } = useEditRegistrationBonus()

  return (
    <>
      <PageHeader
        titleText={t('registrationBonus')}
        subHeader={`Registration Bonus / ${state.id} / Edit`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.registrationBonus)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <Grid container spacing={3} sx={{ padding: '20px' }}>
          <Grid md={6} lg={4} xs={12} item>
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
          <Grid md={6} lg={4} xs={12} item>
            <CustomTextField
              label={t('joiningBonusAmount')}
              placeholder={t('joiningBonusAmount')}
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
          <Grid md={6} lg={4} xs={12} item>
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
          <Grid md={6} lg={4} xs={12} item>
            <CustomTextField
              label={t('wageringMultiplier')}
              placeholder={t('wageringMultiplier')}
              variant='outlined'
              fullWidth
              id='wageringMultiplier'
              name='wageringMultiplier'
              type='number'
              value={values.wageringMultiplier}
              onChange={handleChange}
              error={errors.wageringMultiplier}
              helperText={errors.wageringMultiplier}
              enablevalidation={Boolean(values.wageringMultiplier || errors.wageringMultiplier)}
            />
          </Grid>
          {/* <Grid md={6} lg={4} xs={12} item>
            <CustomTextField
              label={t('currencyCode')}
              placeholder={t('currencyCode')}
              variant='outlined'
              fullWidth
              id='currencyCode'
              name='currencyCode'
              disabled
              value={values.currencyCode}
              onChange={handleChange}
              error={errors.currencyCode}
              helperText={errors.currencyCode}
              enablevalidation={Boolean(values.currencyCode || errors.currencyCode)}
            />
          </Grid> */}
          <Grid md={12} lg={12} xs={12} item>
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
          <Grid md={12} lg={12} xs={12} item>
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
          <Grid md={6} lg={6} xs={12} item>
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
                    id='visibleInPromotion'
                    name='visibleInPromotion'
                    checked={values.visibleInPromotion}
                    onChange={(e) => {
                      setFieldValue('visibleInPromotion', e.target.checked)
                    }}
                  />
                }
                label={t('visibleInPromotions')}
              />
            </FormGroup>
          </Grid>
          <Grid md={12} lg={12} xs={12} item>
            <CustomButton
              id='edit_registration_bonus'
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

export default EditRegistrationBonus
