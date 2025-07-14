import {
  Grid,
  Card,
  Input,
  FormHelperText
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from './styles'
import { useEditReferralBonusController } from './controller/useEditReferralBonusController.js'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import LabelContainer from 'components/ui-kit/LabelContainer/index'
import AutoCompleteField from 'components/ui-kit/AutoCompleteField/index'

const currencyOptions = [
  { id: 1, label: 'BRL', value: '1' }
]

const EditReferralBonus = () => {
  const {
    t,
    state,
    navigate,
    setFieldValue,
    handleSubmit,
    values,
    handleChange,
    errors,
    touched,
    loading,
    handleCurrencyChange
  } = useEditReferralBonusController()

  return (
    <>
      <PageHeader
        titleText={t('bonus')}
        subHeader={`Referral Bonus / ${state.id} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.bonus) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Grid container>
        <Grid md={12} lg={6} item>
          <Card>
            <FormContainer>
              <CustomTextField
                label={t('amount')}
                placeholder={t('amount')}
                variant='outlined'
                fullWidth
                id='amount'
                name='amount'
                type='number'
                value={values.amount}
                onChange={handleChange}
                error={errors.amount}
                helperText={errors.amount}
                enablevalidation={Boolean(values.amount || errors.amount)}
              />

              <AutoCompleteField
                name='currencyId'
                id='currencyId'
                menuItems={currencyOptions}
                label={t('currency')}
                value={values.currencyId}
                onHandleChange={handleCurrencyChange}
                handleChange={handleChange}
                error={touched.currencyId && errors.currencyId}
                helperText={touched.currencyId && errors.currencyId}
                enablevalidation={Boolean(
                  values.currencyId || errors.currencyId
                )}
              />
              <CustomTextField
                label={t('title')}
                placeholder={t('title')}
                variant='outlined'
                fullWidth
                id='title'
                name='title'
                required={false}
                value={values.title}
                onChange={handleChange}
                error={errors.title}
                helperText={errors.title}
                enablevalidation={Boolean(values.title || errors.title)}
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

              <LabelContainer height='60px' label={t('bonusImage')}>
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
              {state?.imageUrl && (
                <img
                  alt='not found'
                  width='75px'
                  src={state.imageUrl}
                />
              )}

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

export default EditReferralBonus
