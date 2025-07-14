import { Card, Dialog, DialogActions, DialogContent, DialogTitle, FormHelperText, Input, Box } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useCategoryController } from './controller/useCategoriesController'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomSelect from 'components/ui-kit/Select/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'

const GamesCategories = () => {
  const {
    t,
    loading,
    filters,
    handleFilters,
    handleOnSearch,
    handleOnResetFilter,
    navigate,
    tableColumns,
    currentPageRows,
    openDialog,
    handleDialogClose,
    handleStatusUpdate,
    statusFilterOption,
    open,
    fileError,
    fileValidation,
    uploadNewAsset,
    newAsset,
    handleClose,
    buttonLoading,
    onDragEnd,
    handleSave,
    isOrderChanged
  } = useCategoryController()
  return (
    <>
      <PageHeader titleText={t('gameCategories')} subHeader={t('gameManagement')} />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={handleOnSearch}
          onResetFilterHandler={handleOnResetFilter}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.gameCategory}
                onChange={(e) => handleFilters('gameCategory', e.target.value)}
                label='Game Category'
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.status}
                onChange={(e) => handleFilters('status', e.target.value)}
                items={statusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          }
          OtherActionComponent={
            <>
              <CustomButton
                variant='contained'
                color='primary'
                size='small'
                noWrap
                disabled={!isOrderChanged}
                sx={{
                  background: (theme) => theme.colors.shamrockGreen,
                  py: 1
                }}
                onClick={handleSave}
                className='form-btn'
              >{t('saveOrder')}
              </CustomButton>
              <CustomButton
                variant='contained'
                color='primary'
                size='small'
                sx={{
                  background: (theme) => theme.colors.shamrockGreen,
                  py: 1
                }}
                onClick={() => {
                  navigate(ROUTE_PATHS.createCategory, {
                    replace: true
                  })
                }}
                className='form-btn'
              >{t('createNew')}
              </CustomButton>
            </>
          }
        />
        <Box className='card-table-box'>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            isDraggableRows
            type='static'
            onDragEnd={onDragEnd}
          />
        </Box>
      </Card>
      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={handleStatusUpdate}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{t('uploadImage')}</DialogTitle>
        <DialogContent>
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
        </DialogContent>
        <DialogActions>
          <CustomButton
            variant='contained'
            color='primary'
            size='small'
            sx={{
              marginBottom: '20px',
              marginLeft: '20px',
              marginRight: '8px'
            }}
            onClick={handleClose}
          >
            <CustomTypography sx={{ color: (theme) => theme.colors.white, padding: '4px' }} value={t('cancel')} />
          </CustomButton>
          <CustomButton
            variant='contained'
            disabled={buttonLoading || Boolean(!newAsset) || Boolean(fileError)}
            color='success'
            size='small'
            sx={{
              marginBottom: '20px',
              marginLeft: '20px',
              marginRight: '8px',
              background: (theme) => theme.colors.shamrockGreen,
              py: 1
            }}
            onClick={uploadNewAsset}
          >
            {
              buttonLoading
                ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                : t('uploadNew')
                }
          </CustomButton>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default GamesCategories
