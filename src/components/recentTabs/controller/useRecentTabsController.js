import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ROUTE_PATHS, ROUTES_NAME } from 'utils/constants/index'
import { useTranslation } from 'react-i18next'

export const useRecentTabsController = () => {
  const { t } = useTranslation()
  const [recentTabs, setRecentTabs] = useState([ROUTE_PATHS.dashboard])
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (Object.keys(ROUTES_NAME).includes(location.pathname)) {
      setRecentTabs((prevState) => {
        if (prevState.includes(location.pathname)) {
          return prevState
        }
        return [...prevState, location.pathname]
      })
    }
  }, [location.pathname])

  useEffect(() => {
    const openedTabs = JSON.parse(localStorage.getItem('recentTabs'))
    if (openedTabs) {
      setRecentTabs(openedTabs)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('recentTabs', JSON.stringify(recentTabs))
  }, [recentTabs])

  const onClickHandler = (pathname) => {
    navigate(pathname, {
      replace: true
    })
  }

  const onCloseHandler = (event, pathname) => {
    event.stopPropagation()
    if (location.pathname === pathname && recentTabs.length > 1) {
      if (recentTabs.indexOf(pathname) === 0) {
        navigate(recentTabs[recentTabs.length - 1])
      } else {
        navigate(recentTabs[recentTabs.indexOf(pathname) - 1])
      }
    } else if (recentTabs.length <= 1) {
      navigate(ROUTE_PATHS.dashboard)
    }
    setRecentTabs((prevState) => prevState.filter((tab) => tab !== pathname))
  }

  const closeAllHandler = () => {
    setRecentTabs([])
    localStorage.removeItem('recentTabs')
  }

  const closeOtherHandler = () => {
    setRecentTabs((prevState) =>
      prevState.filter((tab) => tab === location.pathname)
    )
  }

  return {
    t,
    recentTabs,
    onCloseHandler,
    closeAllHandler,
    closeOtherHandler,
    onClickHandler,
    location
  }
}
