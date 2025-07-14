import PropTypes from 'prop-types'
import CustomTypography from 'components/ui-kit/Typography'
import { Grid } from '@mui/material'
import { GridItem } from 'pages/Profile/styles'
import CustomTextField from 'components/ui-kit/TextField'
import CustomButton from 'components/ui-kit/Button'
import AppLoader from 'components/ui-kit/AppLoader'
import { LOADER_TYPE } from 'utils/constants'

const ChangeInfoForm = ({
  t,
  values,
  handleChange,
  errors,
  adminUserDetails,
  handleSubmit,
  loading
}) => {
  return (
    <Grid container>
      <GridItem item xs={12}>
        <CustomTextField
          id='firstName'
          name='firstName'
          sx={{ marginBottom: '20px' }}
          label={t('firstname')}
          value={values.firstName}
          onChange={handleChange}
          error={errors.firstName}
          helperText={errors.firstName}
          enablevalidation={Boolean(values.firstName || errors.firstName)}
        />
      </GridItem>
      <GridItem item xs={12}>
        <CustomTextField
          id='lastName'
          name='lastName'
          sx={{ marginBottom: '20px' }}
          label={t('lastname')}
          value={values.lastName}
          onChange={handleChange}
          error={errors.lastName}
          helperText={errors.lastName}
          enablevalidation={Boolean(values.lastName || errors.lastName)}
        />
      </GridItem>
      <GridItem item xs={12}>
        <CustomTextField
          id='email'
          name='email'
          sx={{ marginBottom: '20px' }}
          label={t('email')}
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          helperText={errors.email}
          enablevalidation={Boolean(values.email || errors.email)}
        />
      </GridItem>
      <GridItem item xs={12}>
        <CustomButton
          size='large'
          variant='contained'
          disabled={Object.keys(errors).length !== 0}
          onClick={handleSubmit}
          sx={{ marginTop: '8px' }}
        >
          {loading
            ? (
              <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
              )
            : (
              <CustomTypography
                sx={{ fontWeight: 'bold' }}
                value={t('save')}
              />
              )}
        </CustomButton>
      </GridItem>
    </Grid>
  )
}

ChangeInfoForm.propTypes = {
  t: PropTypes.func,
  values: PropTypes.object,
  handleChange: PropTypes.func,
  errors: PropTypes.object,
  adminUserDetails: PropTypes.object,
  handleSubmit: PropTypes.func,
  loading: PropTypes.bool
}

export default ChangeInfoForm
