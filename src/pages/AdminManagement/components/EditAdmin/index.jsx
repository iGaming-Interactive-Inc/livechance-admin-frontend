import {
  Grid,
  Card,
  FormGroup,
  FormControlLabel,
  Checkbox,
  InputLabel
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { useEditAdminController } from './controller/useEditAdminController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import {
  LOADER_TYPE,
  PERMISSION_LABEL,
  ROLE_NAMES,
  ROUTE_PATHS,
  PERMISSIONS
} from 'utils/constants/index'

const EditAdmin = () => {
  const {
    state,
    navigate,
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading,
    permissionObject,
    handleResetPermission
  } = useEditAdminController()

  return (
    <>
      <PageHeader
        titleText='Admins'
        subHeader={`Admins / ${state.id} / Edit`}
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.admins)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <Grid container spacing={3} sx={{ margin: '20px' }}>
          <Grid md={6} lg={6} item>
            <CustomTextField
              label='User Name'
              placeholder='User Name'
              variant='outlined'
              fullWidth
              id='userName'
              name='userName'
              value={values.userName}
              onChange={handleChange}
              error={errors.userName}
              helperText={errors.userName}
              enablevalidation={Boolean(values.userName || errors.userName)}
            />
          </Grid>
          <Grid md={6} lg={6} item>
            <CustomTextField
              label={t('firstName')}
              placeholder={t('firstname')}
              variant='outlined'
              fullWidth
              id='firstName'
              name='firstName'
              value={values.firstName}
              onChange={handleChange}
              error={errors.firstName}
              helperText={errors.firstName}
              enablevalidation={Boolean(values.firstName || errors.firstName)}
            />
          </Grid>
          <Grid md={6} lg={6} item>
            <CustomTextField
              label={t('lastName')}
              placeholder={t('lastName')}
              variant='outlined'
              fullWidth
              id='lastName'
              name='lastName'
              value={values.lastName}
              onChange={handleChange}
              error={errors.lastName}
              helperText={errors.lastName}
              enablevalidation={Boolean(values.lastName || errors.lastName)}
            />
          </Grid>
          <Grid md={6} lg={6} item>
            <CustomTextField
              label={t('phone')}
              placeholder={t('phone')}
              variant='outlined'
              fullWidth
              id='phone'
              name='phone'
              type='number'
              required={false}
              value={values.phone}
              onChange={handleChange}
              error={errors.phone}
              helperText={errors.phone}
              enablevalidation={Boolean(values.phone || errors.phone)}
            />
          </Grid>
          <Grid md={6} xs={6} lg={6} item>
            <FormGroup sx={{ display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='active'
                    name='active'
                    checked={values.active}
                    onChange={handleChange}
                    disabled={
                      !!(state?.id === '1' &&
                      state?.role?.name === ROLE_NAMES.superAdministrator)
                    }
                  />
                }
                label='Active'
              />
            </FormGroup>
          </Grid>
          <Grid container item spacing={3}>
            <Grid item md={12} xs={12} lg={12} sm={12}>
              <InputLabel id='demo-checkbox-select-label'>
                Permissions :
              </InputLabel>
            </Grid>
            {Object.keys(permissionObject).map((key) => (
              <Grid key={key} item md={6} xs={12}>
                <InputLabel key={key} id='demo-checkbox-select-label'>
                  {key}
                </InputLabel>
                {permissionObject[key].map((option) => (
                  <FormControlLabel
                    key={option}
                    control={
                      <Checkbox
                        name={`permission.${key}`}
                        value={option}
                        checked={
                          values.permission[key].includes(PERMISSIONS.READ)
                            ? values.permission[key].includes(option)
                            : false
                        }
                        onChange={handleChange}
                        disabled={
                          (!!(state?.id === '1' &&
                          state?.role?.name === ROLE_NAMES?.superAdministrator)) ||
                          (!values.permission[key].includes(PERMISSIONS.READ) &&
                            option !== PERMISSIONS.READ)
                        }
                      />
                    }
                    label={PERMISSION_LABEL[option]}
                  />
                ))}
              </Grid>
            ))}
          </Grid>
          <Grid md={12} xs={12} lg={12} sm={12} container item spacing={3}>
            <Grid md={6} xs={12} lg={6} sm={12} item>
              <CustomButton
                id='edit_admin_button'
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
                      value={t('submit')}
                    />
                    )}
              </CustomButton>
            </Grid>
            <Grid md={6} xs={12} lg={6} sm={12} item>
              <CustomButton
                id='reset_permissions_button'
                variant='contained'
                onClick={handleResetPermission}
              >
                {loading
                  ? (
                    <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                    )
                  : (
                    <CustomTypography
                      sx={{ fontWeight: 'bold' }}
                      value='Reset Permission'
                    />
                    )}
              </CustomButton>
            </Grid>
          </Grid>
        </Grid>
      </Card>
    </>
  )
}

export default EditAdmin
