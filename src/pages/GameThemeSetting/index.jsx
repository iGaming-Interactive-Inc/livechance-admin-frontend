import { styled } from '@mui/material'
import LockResetIcon from '@mui/icons-material/LockReset'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomButton from 'components/ui-kit/Button/index'
import GameBackgroundThemeList from './components/GameBackgroundThemeList/index'
import GameHeroThemeListing from './components/GameHeroThemeList/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import { useGameThemeSettingController } from './controller/useGameThemeSettingController'
import { LOADER_TYPE } from 'utils/constants/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomTypography from 'components/ui-kit/Typography/index'

const GameThemeSettingManagement = () => {
  const {
    t,
    resetLoading,
    openDialog,
    setOpenDialog,
    handleDialogClose,
    resetToDefaultSettingHandler
  } = useGameThemeSettingController()

  return (
    <>
      <PageHeader
        titleText='Game Theme Settings'
        action={
          <CustomButton
            variant='contained'
            size='medium'
            startIcon={<LockResetIcon />}
            onClick={() => { setOpenDialog(true) }}
          >
            {
              resetLoading
                ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                : <CustomTypography sx={{ fontWeight: 'bold' }} value={t('resetDefault')} />
            }
          </CustomButton>
        }
      />

      {resetLoading
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <>
            <GameHeroThemeListing />
            <br />
            <GameBackgroundThemeList />
          </>
          )}

      <CustomDialog
        dialogOpen={openDialog}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={resetToDefaultSettingHandler}
        title={t('setDefaultTheme')}
        subContent={t('doYouWantToSetDefaultGameTheme')}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('agree')}
      />
    </>
  )
}

export default GameThemeSettingManagement

const StyledLoaderDiv = styled('div')({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
})
