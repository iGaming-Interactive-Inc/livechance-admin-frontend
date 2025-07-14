import React from 'react'
import { Grid, List } from '@mui/material'
import { Link as RouterLink, useLocation, Routes, Route, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { StyledListItem, StyledListItemText } from './styles'
import Profile from 'pages/Profile/index'
import ChangePassword from 'pages/Auth/ChangePassword/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'

const Settings = () => {
  const { t } = useTranslation()
  const location = useLocation()

  return (
    <>
      <PageHeader titleText={t('settings')} />
      <Grid
        container
        sx={{ height: '800px' }}
      >
        <Grid item xs={12} sm={4} lg={3}>
          <List sx={{ margin: '2%' }}>
            <StyledListItem
              id='account-info-tab'
              to={ROUTE_PATHS.settings}
              component={RouterLink}
            >
              <StyledListItemText
                active={location.pathname === ROUTE_PATHS.settings ? 1 : 0}
                primary={t('accountInformation')}
              />
            </StyledListItem>

            <StyledListItem
              id='change-password-tab'
              to={`${ROUTE_PATHS.settings}${ROUTE_PATHS.changePassword}`}
              component={RouterLink}
            >
              <StyledListItemText
                active={location.pathname === `${ROUTE_PATHS.settings}${ROUTE_PATHS.changePassword}` ? 1 : 0}
                primary={t('changePassword')}
              />
            </StyledListItem>
          </List>
        </Grid>
        <Grid item xs={12} sm={8} lg={9}>
          <Routes>
            <Route index element={<Profile />} />
            <Route exact path={ROUTE_PATHS.changePassword} element={<ChangePassword />} />
            <Route path='*' element={<Navigate to={ROUTE_PATHS.notFound} />} />
          </Routes>
        </Grid>
      </Grid>
    </>
  )
}

export default Settings
