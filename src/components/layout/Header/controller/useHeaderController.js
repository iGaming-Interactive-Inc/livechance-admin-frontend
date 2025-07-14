import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { adminLogout } from 'redux-thunk/thunk/auth'

const NAV_MENU_OPTIONS = {
  logout: 'logout',
  settings: 'settings',
  profile: 'profile'
}

export const useHeaderController = ({
  handleLanguageChange
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { i18n } = useTranslation()
  const [anchorElUser, setAnchorElUser] = useState(null)
  const [anchorElLanguage, setAnchorElLanguage] = useState(null)

  const handleChangeLanguage = (languageCode) => {
    dispatch(handleLanguageChange(languageCode))
    setAnchorElLanguage(null)
    i18n.changeLanguage(languageCode)
  }

  const toggleLanguageMenu = (event, closeMenu) => {
    if (closeMenu) {
      setAnchorElLanguage(null)
    } else {
      setAnchorElLanguage(event.currentTarget)
    }
  }

  const toggleUserMenu = (event, closeMenu) => {
    if (closeMenu) {
      setAnchorElUser(null)
    } else {
      setAnchorElUser(event.currentTarget)
    }
  }

  const logoutHandler = () => {
    localStorage.removeItem('recentTabs')
    dispatch(adminLogout({ navigate }))
  }

  return {
    anchorElUser,
    toggleUserMenu,
    t,
    navigate,
    NAV_MENU_OPTIONS,
    setAnchorElUser,
    anchorElLanguage,
    handleChangeLanguage,
    toggleLanguageMenu,
    logoutHandler
  }
}
