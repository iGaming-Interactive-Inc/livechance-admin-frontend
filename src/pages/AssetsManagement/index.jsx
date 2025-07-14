import { Card, CardHeader, Input, FormHelperText } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAssetManagementController } from './controller/useAssetsManagementController'
import { LOADER_TYPE } from 'utils/constants/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const AssetsManagement = () => {
  const {
    t,
    loading,
    allAssetsData,
    tableColumns,
    buttonLoading,
    uploadNewAsset,
    showDialog,
    handleDialogClose,
    deleteAssetHandler,
    newAsset,
    fileError,
    fileValidation
  } = useAssetManagementController()

  return (
    <>
      <PageHeader
        titleText='Assets'
      />

      <Card elevation={0}>
        <CardHeader
          title='Assets'
          action={
            <div style={{ display: 'flex' }}>
              <div>
                <Input
                  id='asset-upload-file'
                  title='image'
                  name='file'
                  sx={{ paddingTop: 0 }}
                  disableUnderline
                  type='file'
                  onChange={fileValidation}
                />
                <FormHelperText sx={{ margin: '3px 0 0' }} error={Boolean(fileError)}>
                  {fileError}
                </FormHelperText>
              </div>
              <CustomButton
                variant='contained'
                disabled={buttonLoading || Boolean(!newAsset) || Boolean(fileError)}
                color='success'
                size='small'
                sx={{
                  marginBottom: '20px',
                  marginLeft: '20px',
                  marginRight: '8px',
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={uploadNewAsset}
              >
                {
                  buttonLoading
                    ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                    : <CustomTypography sx={{ color: 'white', padding: '4px' }} value={t('Upload New')} />
                }
              </CustomButton>
            </div>
          }
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={allAssetsData || []}
            header={tableColumns}
            type='static'
          />
        </div>
      </Card>
      <CustomDialog
        dialogOpen={showDialog}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={deleteAssetHandler}
        title={t('deleteAsset')}
        subContent={t('areYouSureYouWantToDeleteAsset')}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('delete')}
      />
    </>
  )
}

export default AssetsManagement
