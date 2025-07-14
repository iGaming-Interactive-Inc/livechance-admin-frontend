import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { deactivateMFA, fetchAdminsDetails } from 'redux-thunk/thunk/admin'

export const useAdminDetails = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { adminId } = useParams()
  const [openDialog, setOpenDialog] = useState(false)
  const { adminDetail } = useSelector(state => state.admins)
  const adminDetailLoading = useSelector(state => state.loader.tableLoader)

  useEffect(() => {
    if (adminId) {
      dispatch(fetchAdminsDetails(adminId))
    }
    // eslint-disable-next-line
  }, [adminId])

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const remove2FAHandler = () => {
    dispatch(deactivateMFA({
      adminId,
      closeDialog: () => {
        setOpenDialog(false)
        dispatch(fetchAdminsDetails(adminId))
      }
    }))
  }

  return {
    t,
    adminId,
    navigate,
    adminDetail,
    adminDetailLoading,
    remove2FAHandler,
    handleDialogClose,
    openDialog,
    setOpenDialog
  }
}
