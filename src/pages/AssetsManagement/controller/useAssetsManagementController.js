import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch, useSelector } from 'react-redux'
import { TABLE_CELL_TYPE } from 'utils/constants/index'
import { createAsset, deleteAsset, fetchAllAssets } from 'redux-thunk/thunk/galleryAssets'

export const useAssetManagementController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const allAssetsData = useSelector(state => state.assets.allAssets)
  const loading = useSelector(state => state.loader.tableLoader)
  const [showDialog, setShowDialog] = useState(false)
  const [selectedAssetId, setSelectedAsset] = useState(null)
  const [newAsset, setNewAsset] = useState(null)
  const [fileError, setFileError] = useState(null)
  const buttonLoading = useSelector(state => state.loader.submitButtonLoader)

  const tableColumns = [
    {
      id: uuidv4(),
      label: t('assetId'),
      value: 'id',
      type: TABLE_CELL_TYPE.text
    },
    // {
    //   id: uuidv4(),
    //   label: t('title'),
    //   value: 'title',
    //   type: TABLE_CELL_TYPE.text
    // },
    {
      id: uuidv4(),
      label: t('mime'),
      value: 'mime',
      type: TABLE_CELL_TYPE.text
    },
    {
      id: uuidv4(),
      label: t('image'),
      value: 'url',
      type: TABLE_CELL_TYPE.image
    },
    {
      id: uuidv4(),
      label: t('sizeInBytes'),
      value: 'size',
      type: TABLE_CELL_TYPE.text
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
      type: TABLE_CELL_TYPE.deleteIconButton,
      onClick: (row) => {
        setSelectedAsset(row.id)
        setShowDialog(true)
      }
    }
  ]

  useEffect(() => {
    dispatch(fetchAllAssets())
    // eslint-disable-next-line
  }, [])

  const uploadNewAsset = () => {
    const data = new FormData()
    data.append('imageFile', newAsset)
    dispatch(createAsset({
      data,
      onSuccess: () => {
        setNewAsset(null)
        dispatch(fetchAllAssets())
      }
    }))
  }

  const fileValidation = () => {
    const fileInput = document.getElementById('asset-upload-file')
    const filePath = fileInput.value
    const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.gif)$/i

    setNewAsset(fileInput.files[0])
    setFileError(null)

    if (!allowedExtensions.exec(filePath)) {
      setFileError(t('Only Image file format allowed.'))
    }
  }

  const handleDialogClose = () => {
    setShowDialog(false)
  }

  const deleteAssetHandler = () => {
    dispatch(deleteAsset({
      assetId: selectedAssetId,
      onSuccess: () => {
        dispatch(fetchAllAssets())
        handleDialogClose()
      }
    }))
  }

  return {
    t,
    loading,
    tableColumns,
    allAssetsData,
    buttonLoading,
    uploadNewAsset,
    showDialog,
    handleDialogClose,
    deleteAssetHandler,
    newAsset,
    fileError,
    fileValidation
  }
}
