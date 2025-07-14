import { Card, Dialog, DialogContent, DialogTitle, DialogActions, TextField } from '@mui/material'
import { ACTION_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import CustomTable from 'components/ui-kit/Table/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllHostsController } from './controller/useAllHostsController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomSelect from 'components/ui-kit/Select/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import Button from '@mui/material/Button'

const HostManagement = () => {
  const {
    t,
    navigate,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    playerStatusFilterOption,
    allHosts,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    handleAddDeposit,
    depositAmount,
    handleDepositAmountChange,
    openDialogForDeposit
  } = useAllHostsController()

  return (
    <>
      <PageHeader titleText={t('hosts')} subHeader={t('hosts')} />

      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.email}
                onChange={(e) => handleFilters('email', e.target.value)}
                label={t('email')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.userName}
                onChange={(e) => handleFilters('userName', e.target.value)}
                label={t('username')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.active}
                onChange={(e) => handleFilters('active', e.target.value)}
                items={playerStatusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          }
          OtherActionComponent={
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              sx={{
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => {
                navigate(ROUTE_PATHS.createHost, {
                  replace: true
                })
              }}
            >
              <CustomTypography
                sx={{ color: 'white', padding: '4px' }}
                value={t('createNew')}
                variant='subtitle1'
              />
            </CustomButton>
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
              allHosts &&
              Math.ceil(Number(allHosts.count || 0) / rowsPerPage)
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
        open={openDialogForDeposit.show && openDialogForDeposit.type === ACTION_TYPE.deposit}
        onClose={handleDialogClose}
      >
        <DialogTitle>Deposit Money</DialogTitle>
        <DialogContent>
          <TextField
            label='Deposit Amount'
            type='number'
            value={depositAmount || ''}
            onChange={(e) => handleDepositAmountChange(e.target.value)}
            InputProps={{
              inputProps: { min: 0 }
            }}
          />

        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} color='secondary'>
            Cancel
          </Button>
          <Button
            onClick={handleAddDeposit}
            color='primary'
            disabled={!depositAmount}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default HostManagement
