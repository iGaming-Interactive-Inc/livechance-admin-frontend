import React from 'react'
import {
  Grid,
  Card,
  Checkbox,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'

import { useEditRoleController } from './controller/useEditRoleController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import {
  LOADER_TYPE,
  PERMISSIONS,
  PERMISSION_LABEL,
  ROUTE_PATHS
} from 'utils/constants/index'

const EditRole = () => {
  const {
    state,
    navigate,
    t,
    handleSubmit,
    values,
    handleChange,
    errors,
    loading,
    roleTypeFilterOption,
    permissionObject
  } = useEditRoleController()

  return (
    <>
      <PageHeader
        titleText='Roles'
        subHeader={`Roles / ${state.id} / Edit`}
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
          <Grid container item spacing={3}>
            <Grid item md={12} xs={12}>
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
                        disabled={
                          !values.permission[key].includes(PERMISSIONS.READ) &&
                          option !== PERMISSIONS.READ
                        }
                        onChange={handleChange}
                      />
                    }
                    label={PERMISSION_LABEL[option]}
                  />
                ))}
              </Grid>
            ))}
          </Grid>
          <Grid item md={6} xs={12}>
            <CustomButton
              id='editRole_button'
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
        </Grid>
      </Card>
    </>
  )
}

export default EditRole
