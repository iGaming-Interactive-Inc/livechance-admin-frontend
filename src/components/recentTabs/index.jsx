import React from 'react'
import CloseIcon from '@mui/icons-material/Close'
import { Button, Grid } from '@mui/material'
import ButtonGroup from '@mui/material/ButtonGroup'
import { ROUTES_NAME } from 'utils/constants/index'
import { useRecentTabsController } from './controller/useRecentTabsController'

export const RecentTabs = () => {
  const {
    t,
    recentTabs,
    location,
    onCloseHandler,
    closeAllHandler,
    closeOtherHandler,
    onClickHandler
  } = useRecentTabsController()

  return (
    <Grid container sx={{}}>
      <Grid container item md={10} xs={12} style={{}}>
        {recentTabs.map((pathname) => (
          <Grid key={pathname} item>
            <Button
              key={pathname}
              variant='outlined'
              onClick={() => onClickHandler(pathname)}
              sx={{
                '&:hover': { backgroundColor: 'transparent' },
                margin: '5px'
              }}
              endIcon={
                <CloseIcon
                  onClick={(event) => {
                    onCloseHandler(event, pathname)
                  }}
                  sx={{
                    '&:hover': { color: 'red' },
                    backgroundColor: '#b7b7b7'
                  }}
                />
              }
            >
              <span
                style={{
                  marginLeft: '10px',
                  color: location.pathname === pathname ? 'green' : 'black'
                }}
              >
                {t(ROUTES_NAME[pathname])}
              </span>
            </Button>
          </Grid>
        ))}
      </Grid>
      <Grid item md={2} xs={12}>
        <ButtonGroup variant='outlined' aria-label='outlined button group'>
          <Button onClick={closeAllHandler}>{t('closeAll')}</Button>
          <Button onClick={closeOtherHandler}>{t('closeOthers')}</Button>
        </ButtonGroup>
      </Grid>
    </Grid>
  )
}
