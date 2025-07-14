import { Card, Dialog, DialogContent, DialogContentText, DialogTitle, IconButton } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useGamesProviderController } from './controller/useGamesProviderController'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTypography from 'components/ui-kit/Typography/index'
// import AppLoader from 'components/ui-kit/AppLoader/index'
import CloseIcon from '@mui/icons-material/Close'
import { StyledDialogActions } from 'components/molecules/FilterDialog/styles'
import CustomButton from 'components/ui-kit/Button/index'

const GamesProviders = () => {
  const {
    t,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    allProvidersData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    addCountryDialog,
    // setAddCountryDialog,
    handleCountryDialogClose,
    country,
    setCountry,
    addCountryHandler
  } = useGamesProviderController()
  return (
    <>
      <PageHeader titleText={t('providers')} subHeader={t('gameManagement')} />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              {/* <CustomTextField
                value={filters.providerId}
                onChange={(e) => handleFilters('providerId', e.target.value)}
                label='Provider ID'
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              /> */}
              <CustomTextField
                value={filters.name}
                onChange={(e) => handleFilters('name', e.target.value)}
                label='Provider Name'
                labeltype='filter'
                size='small'
              />
            </>
          }
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allProvidersData &&
              Math.ceil(Number(allProvidersData.count || 0) / rowsPerPage)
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
        handleAgreeConfirm={updateStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
      <Dialog
        open={addCountryDialog}
        onClose={handleDialogClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        sx={{
          '& .MuiPaper-root': {
            borderRadius: '12px'
          }
        }}
      >
        <>
          <DialogTitle id='alert-dialog-title'>Add Country</DialogTitle>
          <IconButton
            aria-label='close'
            onClick={handleCountryDialogClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500]
            }}
          >
            <CloseIcon />
          </IconButton>
          <DialogContent>
            <DialogContentText id='alert-dialog-description'>
              <input type='text' name='addCountry' onChange={(e) => setCountry(e.target.value)} value={country} />
            </DialogContentText>
          </DialogContent>
          <StyledDialogActions>
            <CustomButton onClick={handleCountryDialogClose} id='cancel-action'>
              Cancel
            </CustomButton>
            <CustomButton disabled={!country} variant='contained' id='confirm-action' onClick={addCountryHandler}>
              <CustomTypography
                value='Add'
              />
            </CustomButton>
          </StyledDialogActions>
        </>
      </Dialog>
    </>
  )
}

export default GamesProviders
