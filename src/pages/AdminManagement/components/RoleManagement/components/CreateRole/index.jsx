import React from 'react'
import { Grid, Card, Select, InputLabel, MenuItem } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import { useCreateRoleController } from './controller/useCreateRoleController'

const CreateRole = () => {
  const { t, navigate, loading, handleSubmit, roleTypeFilterOption, values, handleChange, errors } =
    useCreateRoleController()

  return (
    <>
      <PageHeader
        titleText='Roles'
        subHeader='Role / New'
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.roleManagement)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card>
        <Grid container spacing={3} sx={{ margin: '20px' }}>
          <Grid item md={6} xs={12}>
            <CustomTextField
              label='Role Name'
              placeholder='Role Name'
              variant='outlined'
              fullWidth
              id='name'
              name='name'
              value={values.name}
              onChange={handleChange}
              error={errors.name}
              helperText={errors.name}
              enablevalidation={Boolean(values.name || errors.name)}
            />
          </Grid>
          <Grid item md={6} xs={12}>
            <InputLabel id='demo-simple-select-label'>Role Type</InputLabel>
            <Select
              id='roleType'
              name='roleType'
              required
              value={values.roleType}
              onChange={handleChange}
              labeltype='filter'
              label='Role Type'
            >
              {roleTypeFilterOption.map((roleType) => (
                <MenuItem key={roleType.value} value={roleType.value}>
                  {roleType.label}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item md={6} xs={12}>
            <CustomButton
              id='create_button'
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

export default CreateRole
