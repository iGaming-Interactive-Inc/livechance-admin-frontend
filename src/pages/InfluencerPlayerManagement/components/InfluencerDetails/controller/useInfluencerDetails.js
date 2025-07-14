import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPlayerDetails, removePlayerMFA } from 'redux-thunk/thunk/players'
import { depositManualAmount } from 'redux-thunk/thunk/transactions'

export const useInfluencerDetails = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { userId } = useParams()
  const [openDialog, setOpenDialog] = useState(false)

  const [amount, setAmount] = useState(0.0000)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [openManualDepositDialog, setOpenManualDepositDialog] = useState(false)
  const [depositLoading, setDepositLoading] = useState(false)
  const { playerDetail } = useSelector(state => state.players)
  const playerDetailLoading = useSelector(state => state.loader.tableLoader)

  useEffect(() => {
    if (userId) {
      dispatch(fetchPlayerDetails(userId))
    }
    // eslint-disable-next-line
  }, [userId])

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const remove2FAHandler = () => {
    dispatch(removePlayerMFA({
      userId,
      onSuccess: () => { dispatch(fetchPlayerDetails(userId)) },
      handleDialogClose
    }))
  }

  const depositAmountHandler = () => {
    setDepositLoading(true)
    dispatch(depositManualAmount({
      data: { userId, walletId: selectedWallet, amount },
      onComplete: () => {
        setAmount(0.0000)
        setSelectedWallet(null)
        setDepositLoading(false)
        setOpenManualDepositDialog(false)
      }
    }))
  }

  return {
    t,
    userId,
    navigate,
    playerDetail,
    playerDetailLoading,
    handleDialogClose,
    remove2FAHandler,
    openDialog,
    setOpenDialog,
    amount,
    setAmount,
    setSelectedWallet,
    depositLoading,
    depositAmountHandler,
    openManualDepositDialog,
    setOpenManualDepositDialog
  }
}
