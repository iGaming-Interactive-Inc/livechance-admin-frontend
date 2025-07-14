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
import { useEditDepositBonusController } from './controller/useEditDepositBonusController'

const EditDepositBonus = () => {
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
  } = useEditDepositBonusController()

  return (
    <>
      <PageHeader
        titleText={t('depositBonus')}
        subHeader={`Deposit Bonus / ${state.id} / Edit`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.depositBonus)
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
              label={t('maxDepositBonusAmount')}
              placeholder={t('maxDepositBonusAmount')}
              variant='outlined'
              fullWidth
              id='maxDepositBonusAmount'
              name='maxDepositBonusAmount'
              type='number'
              value={values.maxDepositBonusAmount}
              onChange={handleChange}
              error={errors.maxDepositBonusAmount}
              helperText={errors.maxDepositBonusAmount}
              enablevalidation={Boolean(values.maxDepositBonusAmount || errors.maxDepositBonusAmount)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('minDeposit')}
              placeholder={t('minDeposit')}
              variant='outlined'
              fullWidth
              id='minDeposit'
              name='minDeposit'
              type='number'
              required={false}
              value={values.minDeposit}
              onChange={handleChange}
              error={errors.minDeposit}
              helperText={errors.minDeposit}
              enablevalidation={Boolean(values.minDeposit || errors.minDeposit)}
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
          <Grid xs={12} sm={6} md={3} lg={3} item>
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
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('firstDeposit')}
              placeholder={t('firstDeposit')}
              variant='outlined'
              fullWidth
              id='deposit1'
              name='deposit1'
              type='number'
              value={values.deposit1}
              onChange={handleChange}
              error={errors.deposit1}
              helperText={errors.deposit1}
              enablevalidation={Boolean(values.deposit1 || errors.deposit1)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('secondDeposit')}
              placeholder={t('secondDeposit')}
              variant='outlined'
              fullWidth
              id='deposit2'
              name='deposit2'
              type='number'
              value={values.deposit2}
              onChange={handleChange}
              error={errors.deposit2}
              helperText={errors.deposit2}
              enablevalidation={Boolean(values.deposit2 || errors.deposit2)}
            />
          </Grid>
          <Grid xs={12} sm={6} md={3} lg={3} item>
            <CustomTextField
              label={t('thirdDeposit')}
              placeholder={t('thirdDeposit')}
              variant='outlined'
              fullWidth
              id='deposit3'
              name='deposit3'
              type='number'
              value={values.deposit3}
              onChange={handleChange}
              error={errors.deposit3}
              helperText={errors.deposit3}
              enablevalidation={Boolean(values.deposit3 || errors.deposit3)}
            />
          </Grid>
          {/* <Grid xs={12} sm={6} md={3} lg={3} item>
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
            </FormGroup>
          </Grid>
          <Grid xs={12} sm={12} md={12} lg={12} mt={2} item>
            <CustomButton
              id='create_deposit_bonus_button'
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

export default EditDepositBonus
