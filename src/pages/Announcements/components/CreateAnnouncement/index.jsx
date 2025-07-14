import React from 'react'
import {
  Grid,
  Card,
  Checkbox,
  FormGroup,
  FormControlLabel
} from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTextField from 'components/ui-kit/TextField'
import CustomTypography from 'components/ui-kit/Typography'
import PageHeader from 'components/molecules/PageHeader/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

import { useCreateAnnouncementController } from './controller/useCreateAnnouncementController'
const CreateAnnouncement = () => {
  const {
    t,
    navigate,
    loading,
    handleSubmit,
    values,
    handleChange,
    errors
  } = useCreateAnnouncementController()
  return (
    <>
      <PageHeader
        titleText={t('announcements')}
        subHeader='Announcement / New'
        action={
          <CustomButton
            variant='contained'
            size='small'
            onClick={() => {
              navigate(ROUTE_PATHS.announcements)
            }}
          >
            {t('back')}
          </CustomButton>
        }
      />
      <Card sx={{ p: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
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
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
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
          </Grid>
          <Grid item xs={12} md>
            <FormGroup sx={{ pt: 2 }}>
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
          </Grid>
          <Grid item xs={12} md='auto'>
            <CustomButton
              variant='contained'
              disabled={Object.values(errors).some((error) => !!error) || loading}
              onClick={handleSubmit}
              style={{ marginTop: '20px' }}
            >
              {loading
                ? (
                  <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                  )
                : (
                  <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
                  )}
            </CustomButton>
          </Grid>
        </Grid>
      </Card>
    </>
  )
}

export default CreateAnnouncement
