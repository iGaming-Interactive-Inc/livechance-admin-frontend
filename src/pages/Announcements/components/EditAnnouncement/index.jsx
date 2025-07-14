import React from 'react'
import {
  Grid,
  Card,
  Checkbox,
  FormGroup,
  Box,
  FormControlLabel
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import { useEditAnnouncementController } from './controller/useEditAnnouncementController'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const EditAnnouncement = () => {
  const {
    state,
    navigate,
    t,
    values,
    handleChange,
    errors,
    loading,
    handleSubmit
  } = useEditAnnouncementController()
  return (
    <>
      <PageHeader
        titleText={t('announcements')}
        subHeader={`Announcements / ${state?.id} / Edit`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => navigate(ROUTE_PATHS.announcements)}>
            {t('back')}
          </CustomButton>
        }
      />
      <Grid container spacing={3}>
        <Grid xs={12} md={6} item>
          <Card sx={{ height: '100%', p: 2 }}>
            <Box style={{ display: 'flex', gap: '10px' }}>
              <Box style={{ flex: '1' }}>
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
                />
              </Box>
              <Box style={{ flex: '1' }}>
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
                />
              </Box>
              {/* <Checkbox
                  id='status'
                  name='status'
                  checked={values.status}
                  onChange={handleChange}
                /> */}
            </Box>
            <FormGroup sx={{ mb: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    id='status'
                    name='status'
                    checked={values.status}
                    onChange={handleChange}
                  />
                }
                label={t('active')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    id='isPinned'
                    name='isPinned'
                    checked={values.isPinned}
                    onChange={handleChange}
                  />
                }
                label={t('pin')}
              />
            </FormGroup>
            <Box>
              <CustomButton
                variant='contained'
                disabled={Object.values(errors).some((error) => !!error) || loading}
                onClick={handleSubmit}
              >
                {loading
                  ? (
                    <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                    )
                  : (
                    <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
                    )}
              </CustomButton>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default EditAnnouncement
