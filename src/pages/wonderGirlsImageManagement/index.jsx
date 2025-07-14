import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import AddImageDialog from '../../components/CustomComponent/AddImageDialog'
import { useAllWonderGirlsImageController } from './controller/useAllWonderGirlsImageController'

const WonderGirlsImageManagement = () => {
  const {
    t,
    loading,
    allWonderGirls,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    deleteBannerHandler,
    openDialogCreateNew,
    handleCreateNewWonderGirl,
    handleOpenDailogForCreateNew,
    handleCloseDailogForCreateNew,
    addedImages,
    setAddedImages
  } = useAllWonderGirlsImageController()

  return (
    <>
      <PageHeader titleText='Wonder Girls' />

      <Card elevation={0}>
        <CardHeader
          // title='Wonder Girls'
          action={
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{
                marginBottom: '20px',
                marginLeft: '20px',
                marginRight: '8px',
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => {
                handleOpenDailogForCreateNew()
                // navigate(ROUTE_PATHS.createWonderGirlsImages, {
                //   replace: true
                // })
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value='Create new'
                variant='subtitle1'
              />
            </CustomButton>
          }
        />
        {/* <CardHeader title='-- Filters section -- ' /> */}
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allWonderGirls &&
              Math.ceil(Number(allWonderGirls.count || 0) / rowsPerPage)
            }
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={
          openDialog.isDeleteBtn ? deleteBannerHandler : updateStatusHandler
        }
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={openDialog.isDeleteBtn ? 'Delete' : 'update'}
        agreeButtonLoading={loading}
      />

      <CustomDialog
        dialogOpen={openDialogCreateNew.show}
        handleDialogClose={handleCloseDailogForCreateNew}
        handleAgreeConfirm={handleCreateNewWonderGirl}
        title='Create New Wonder Girl'
        subContent={
          <AddImageDialog
            addedImages={addedImages}
            setAddedImages={setAddedImages}
            maximumImage={5}
            recommendedImgResolution='1026 × 968 px'
          />
        }
        buttonFirstString={t('cancel')}
        buttonSecondString='Submit'
        agreeButtonLoading={loading}
        // recommendedImgResolution={'3673 × 1208 px'}
      />
    </>
  )
}

export default WonderGirlsImageManagement
