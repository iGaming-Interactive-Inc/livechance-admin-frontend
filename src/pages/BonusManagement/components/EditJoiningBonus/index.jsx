import {
  Card,
  Input,
  Divider,
  FormHelperText,
  Box
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { FormContainer } from 'App.styles'
import { useEditJoiningBonusController } from './controller/useEditJoiningBonusController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import LabelContainer from 'components/ui-kit/LabelContainer/index'

const EditJoiningBonus = () => {
  const { state, navigate, t, setFieldValue, handleSubmit, values, handleChange, errors, loading } =
    useEditJoiningBonusController()

  return (
    <>
      <PageHeader
        titleText={t('bonus')}
        subHeader={`Joining Bonus / ${state.id} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.bonus) }}>
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <div style={{ margin: '10px 15px' }}>
          <FormContainer>
            <div style={{ minWidth: 60 }}>
              <Box component='strong' sx={{ color: (theme) => theme.colors.black }}>
                {t('brl')}
              </Box>
            </div>
            <CustomTextField
              type='number'
              label={t('minDepositAmount')}
              placeholder={t('minDepositAmount')}
              variant='outlined'
              id='BRLMinDeposit'
              name='BRLMinDeposit'
              value={values.BRLMinDeposit}
              onChange={handleChange}
              error={errors.BRLMinDeposit}
              helperText={errors.BRLMinDeposit}
            />
            <CustomTextField
              type='number'
              label={t('maxBonusAmount')}
              placeholder={t('maxBonusAmount')}
              variant='outlined'
              id='BRLMaxBonus'
              name='BRLMaxBonus'
              value={values.BRLMaxBonus}
              onChange={handleChange}
              error={errors.BRLMaxBonus}
              helperText={errors.BRLMaxBonus}
            />
            <CustomTextField
              type='number'
              label={t('percentage')}
              placeholder={t('percentage')}
              variant='outlined'
              id='BRLPercentage'
              name='BRLPercentage'
              value={values.BRLPercentage}
              onChange={handleChange}
              error={errors.BRLPercentage}
              helperText={errors.BRLPercentage}
            />
          </FormContainer>
          <Divider />

          <FormContainer style={{ alignItems: 'start' }}>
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
          </FormContainer>

          <CustomButton
            disabled={Object.values(errors).length > 0 || loading}
            variant='contained'
            onClick={handleSubmit}
          >
            {
            loading
              ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
              : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
          }
          </CustomButton>
        </div>
      </Card>
    </>
  )
}

export default EditJoiningBonus
