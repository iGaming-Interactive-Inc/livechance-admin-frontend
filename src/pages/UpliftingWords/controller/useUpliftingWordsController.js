import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants/index'
import { openWarningToaster } from 'utils/common-services/toaster.services'
import { fetchAllUpliftingWords, updateUpliftingWordStatus } from 'redux-thunk/thunk/upliftingWords'

export const useUpliftingWordsController = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [openDialog, setOpenDialog] = useState({ show: false })
  const [selectedWord, setSelectedWord] = useState(null)
  const [showEditWordDetailDialog, setShowEditWordDetailDialog] = useState(false)
  const allUpliftingWords = useSelector(state => state.upliftingWords.allUpliftingWords)
  const loading = useSelector(state => state.loader.tableLoader)

  const [currentPageRows, setCurrentPageRows] = useState([])

  const editOrDisableHandler = (data, action) => {
    setSelectedWord(data)
    if (action === ACTION_TYPE.update) {
      setShowEditWordDetailDialog(true)
    }
    if (action === ACTION_TYPE.delete) {
      if (data.multipliers <= 1) {
        openWarningToaster(dispatch, 'Multiplier should be greater than 1')
      } else {
        const title = data.status
          ? t('disableUpliftingWords')
          : t('enableUpliftingWords')

        const message = data.status
          ? t('doYouWantToDisableThisUpliftingWord')
          : t('doYouWantToActiveThisUpliftingWord')
        setOpenDialog({ show: true, message, title })
      }
    }
  }

  const updateStatusHandler = () => {
    dispatch(updateUpliftingWordStatus({
      data: {
        upliftingWordId: selectedWord.id,
        status: !selectedWord.status
      },
      onSuccess: refetchUpliftingWordsList
    }))
  }

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('id'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('word'),
      value: 'word',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('multipliers'),
      value: 'multipliers',
      type: TABLE_CELL_TYPE.crashMultiplier
    },
    {
      id: uuidv4(),
      label: t('status'),
      value: 'status',
      type: TABLE_CELL_TYPE.status
    },
    {
      id: uuidv4(),
      label: t('createdAt'),
      value: 'createdAt',
      type: TABLE_CELL_TYPE.date
    },
    {
      id: uuidv4(),
      label: t('action'),
      value: 'action',
      activeKey: 'status',
      type: TABLE_CELL_TYPE.editAndDisableCell,
      onClick: editOrDisableHandler
    }
  ]

  useEffect(() => {
    dispatch(fetchAllUpliftingWords())
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (allUpliftingWords) {
      setCurrentPageRows(allUpliftingWords)
    }
  }, [allUpliftingWords])

  const refetchUpliftingWordsList = () => {
    dispatch(fetchAllUpliftingWords())
    handleDialogClose()
  }

  const handleDialogClose = (value) => {
    setOpenDialog(false)
  }

  const closeEditWordDetailDialog = () => {
    setShowEditWordDetailDialog(false)
    setSelectedWord(null)
  }

  return {
    t,
    loading,
    navigate,
    tableColumns,
    currentPageRows,
    allUpliftingWords,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    selectedWord,
    showEditWordDetailDialog,
    closeEditWordDetailDialog
  }
}
