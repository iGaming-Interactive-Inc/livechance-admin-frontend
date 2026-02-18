import { Card, CardHeader, Box, Typography, Switch, FormControlLabel } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useBreezePayoutsController } from './controller/useBreezePayoutsController'
import CustomSelect from 'components/ui-kit/Select/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import DeclineContent from './components/DeclineContent/index'

const BreezePayouts = () => {
  const {
    t,
    loading,
    allBreezePayouts,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    handleRowChange,
    openDialog,
    handleDialogClose,
    handleDeclineRequest,
    declineReason,
    setDeclineReason,
    releaseMode,
    handleModeToggle,
    modeLoading
  } = useBreezePayoutsController()

  return (
    <>
      <PageHeader
        titleText='Breeze Payouts'
        subHeader='Breeze Payouts'
      />

      <Card elevation={0}>
        <CardHeader
          title='Breeze Payouts'
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant='body2' color='text.secondary'>
                Payout Mode:
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={releaseMode === 'AUTOMATIC'}
                    onChange={handleModeToggle}
                    disabled={modeLoading}
                    color='primary'
                  />
                }
                label={releaseMode === 'AUTOMATIC' ? 'Automatic' : 'Manual (Admin Approval)'}
              />
            </Box>
          }
        />

        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomSelect
                value={filters.status}
                onChange={e => handleFilters('status', e.target.value)}
                items={statusFilterOption}
                labeltype='filter'
                label='Status'
              />
            </>
          )}
        />

        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allBreezePayouts && Math.ceil(Number(allBreezePayouts.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={handleDeclineRequest}
        title='Decline Breeze Payout'
        subContent={<DeclineContent declineReason={declineReason} setDeclineReason={setDeclineReason} />}
        buttonFirstString='Cancel'
        buttonSecondString='Decline Payout'
        agreeButtonLoading={loading}
      />
    </>
  )
}

export default BreezePayouts
