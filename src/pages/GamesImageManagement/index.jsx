
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllGameImageController } from './controller/useAllGameImageController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import AddImageDialog from '../../components/CustomComponent/AddImageDialog'

const GameImagesManagement = () => {
  const {
    t,
    loading,
    allGameImage,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    openDialogToEditHero,
    handleCloseDailogToEditHeroImage,
    addedImages,
    setAddedImages,
    handleEditHeroImage
  } = useAllGameImageController()

  return (
    <>
      <PageHeader titleText='Custom Games Hero Image' />

      <Card elevation={0}>
        {/* <CardHeader
          title='Games'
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
                navigate(ROUTE_PATHS.createBanner, {
                  replace: true
                })
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value='Create new'
                variant='subtitle1'
              />
            </CustomButton>
          }
        /> */}
        {/* <CardHeader title='-- Filters section -- ' /> */}
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allGameImage && Math.ceil(Number(allGameImage.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={updateStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />

      <CustomDialog
        dialogOpen={openDialogToEditHero.show}
        handleDialogClose={handleCloseDailogToEditHeroImage}
        handleAgreeConfirm={handleEditHeroImage}
        title={openDialogToEditHero.title}
        subContent={<AddImageDialog addedImages={addedImages} setAddedImages={setAddedImages} maximumImage={1} recommendedImgResolution='867 × 1444 px' />}
        buttonFirstString={t('cancel')}
        buttonSecondString='Submit'
        agreeButtonLoading={loading}
      />
    </>
  )
}

export default GameImagesManagement
