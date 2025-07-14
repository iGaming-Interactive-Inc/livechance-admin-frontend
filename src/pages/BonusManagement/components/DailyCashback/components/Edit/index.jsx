import {
  Card,
  Divider,
  Grid,
  FormGroup,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { FormContainer } from 'App.styles'
import { useEditDailyCashbackController } from './controller/useEditDailyCashbackController'

const EditDailyCashback = () => {
  const { state, navigate, t, setFieldValue, handleSubmit, values, handleChange, errors, loading } =
    useEditDailyCashbackController()

  return (
    <>
      <PageHeader
        titleText={t('bonus')}
        subHeader={`Cashback / ${state.id} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.cashback) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <div style={{ margin: '10px 15px' }}>
          <FormContainer>
            <CustomTextField
              type='text'
              label={t('title')}
              placeholder={t('title')}
              variant='outlined'
              id='title'
              name='title'
              value={values.title}
              onChange={handleChange}
              error={errors.title}
              helperText={errors.title}
            />
            <CustomTextField
              type='number'
              label={t('daysToClear')}
              placeholder={t('daysToClear')}
              variant='outlined'
              id='daysToClear'
              name='daysToClear'
              value={values.daysToClear}
              onChange={handleChange}
              error={errors.daysToClear}
              helperText={errors.daysToClear}
            />
            <CustomTextField
              type='number'
              label={t('claimedCount')}
              placeholder={t('claimedCount')}
              variant='outlined'
              id='claimedCount'
              name='claimedCount'
              value={values.claimedCount}
              onChange={handleChange}
              error={errors.claimedCount}
              helperText={errors.claimedCount}
            />
          </FormContainer>
          <Divider />

          <FormContainer style={{ alignItems: 'start' }}>
            <CustomTextField
              label={t('description')}
              placeholder={t('description')}
              variant='outlined'
              fullWidth
              id='description'
              name='description'
              required={false}
              value={values.description}
              onChange={handleChange}
              error={errors.description}
              helperText={errors.description}
              enablevalidation={Boolean(values.description || errors.description)}
            />
            <CustomTextField
              label={t('termsAndConditions')}
              placeholder={t('termsAndConditions')}
              variant='outlined'
              fullWidth
              id='termsAndConditions'
              name='termsAndConditions'
              required={false}
              value={values.termsAndConditions}
              onChange={handleChange}
              error={errors.termsAndConditions}
              helperText={errors.termsAndConditions}
              enablevalidation={Boolean(values.termsAndConditions || errors.termsAndConditions)}
            />
            <CustomTextField
              type='number'
              label='Cashback Percentage'
              placeholder='Cashback Percentage'
              variant='outlined'
              id='directCreditPercent'
              name='directCreditPercent'
              value={values.directCreditPercent}
              onChange={handleChange}
              error={errors.directCreditPercent}
              helperText={errors.directCreditPercent}
            />
          </FormContainer>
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

          <Grid xs={12} sm={6} md={3} lg={3} item>
            <FormGroup sx={{ display: 'block' }}>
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
        </div>
      </Card>
    </>
  )
}

export default EditDailyCashback
