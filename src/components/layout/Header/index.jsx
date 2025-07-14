import { useSelector, useDispatch } from 'react-redux'
import MenuIcon from '@mui/icons-material/Menu'
import LogoutIcon from '@mui/icons-material/Logout'
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts'
import AppHeader from 'components/ui-kit/AppHeader/index'
import { RightSideOptionContainer, StyledIconButton } from './styles'
import { handleDrawerToggle } from 'redux-thunk/redux/hamSlice'
import { handleLanguageChange } from 'redux-thunk/redux/authSlice'
import { useHeaderController } from './controller/useHeaderController'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import { ROUTE_PATHS } from 'utils/constants/index'
import LanguageMenu from './components/LanguageMenu/index'

const Header = () => {
  const dispatch = useDispatch()
  const { t, navigate, anchorElLanguage, toggleLanguageMenu, handleChangeLanguage, logoutHandler } = useHeaderController({
    handleLanguageChange
  })

  const selectedLanguage = useSelector(state => state.auth.language)
  const isSideNavOpen = useSelector(state => state.ham.openHam)

  return (
    <AppHeader
      openDrawer={isSideNavOpen}
      handleDrawer={() => dispatch(handleDrawerToggle())}
      left={
        (
          <StyledIconButton
            color='inherit'
            aria-label='open drawer'
            id='expand_sidebar'
            onClick={() => dispatch(handleDrawerToggle())}
            edge='start'
            mr={2}
            sx={{ padding: 1 }}
          >
            <MenuIcon sx={{ fill: (theme) => theme.colors.white }} />
          </StyledIconButton>
        )
      }
      right={
        <RightSideOptionContainer>
          <LanguageMenu
            toggleLanguageMenu={toggleLanguageMenu}
            anchorElLanguage={anchorElLanguage}
            handleChangeLanguage={handleChangeLanguage}
            selectedLanguage={selectedLanguage}
          />
          <CustomButton
            variant='contained'
            sx={{
              backgroundColor: (theme) => theme.colors.black,
              '&:hover': {
                backgroundColor: (theme) => theme.colors.grey500
              }
            }}
            onClick={() => navigate(ROUTE_PATHS.settings)}
          >
            <ManageAccountsIcon sx={{ fill: (theme) => theme.colors.white, marginRight: '10px' }} />
            <CustomTypography
              sx={{ fontWeight: 'bold' }}
              value={t('profile')}
            />
          </CustomButton>
          <CustomButton
            variant='contained'
            id='logout-action'
            sx={{
              backgroundColor: (theme) => theme.colors.black,
              '&:hover': {
                backgroundColor: (theme) => theme.colors.grey500
              }
            }}
            onClick={logoutHandler}
          >
            <LogoutIcon sx={{ fill: (theme) => theme.colors.white, marginRight: '10px' }} />
            <CustomTypography
              sx={{ fontWeight: 'bold' }}
              value={t('logout')}
            />
          </CustomButton>
        </RightSideOptionContainer>
      }
    />
  )
}

export default Header
