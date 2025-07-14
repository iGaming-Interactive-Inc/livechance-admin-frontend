import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { resetDefaultThemeSetting } from 'redux-thunk/thunk/gameTheme'
import { DEFAULT_GAME_ID } from 'utils/constants/index'

export const useGameThemeSettingController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [resetLoading, setResetLoading] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const resetToDefaultSettingHandler = () => {
    setOpenDialog(false)
    setResetLoading(true)

    dispatch(resetDefaultThemeSetting({
      data: { gameId: String(DEFAULT_GAME_ID.CRASH) },
      onFinish: () => {
        setResetLoading(false)
      }
    }))
  }

  return {
    t,
    resetLoading,
    openDialog,
    setOpenDialog,
    handleDialogClose,
    resetToDefaultSettingHandler
  }
}
