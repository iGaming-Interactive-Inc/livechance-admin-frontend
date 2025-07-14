import { Card } from '@mui/material'
import { ROUTE_PATHS } from 'utils/constants/index'
import CustomTable from 'components/ui-kit/Table/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAllPlayersController } from './controller/useAllPlayersController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomSelect from 'components/ui-kit/Select/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import DateRangePickerInput from 'components/ui-kit/DateRangePickerInput/index'

const PlayerManagement = () => {
  const {
    t,
    navigate,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    playerStatusFilterOption,
    allPlayersData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    datePickerHandler
  } = useAllPlayersController()

  return (
    <>
      <PageHeader titleText={t('players')} subHeader={t('users')} />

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
                value={filters.affiliatedBy}
                onChange={(e) => handleFilters('affiliatedBy', e.target.value)}
                label='Affiliated By'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.referralCode}
                onChange={(e) => handleFilters('referralCode', e.target.value)}
                label='Referral Code'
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
              <CustomTextField
                value={filters.firstName}
                onChange={(e) => handleFilters('firstName', e.target.value)}
                label='First name'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.lastName}
                onChange={(e) => handleFilters('lastName', e.target.value)}
                label='Last name'
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.status}
                onChange={(e) => handleFilters('status', e.target.value)}
                items={playerStatusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          }
          DatePickerFields={
            <>
              <DateRangePickerInput
                startText='From Registration'
                endText={t('toRegistration')}
                value={[filters.fromRegistration, filters.toRegistration]}
                onChange={datePickerHandler}
                type='dateFilter'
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
                navigate(ROUTE_PATHS.createUser, {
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
              allPlayersData &&
              Math.ceil(Number(allPlayersData.count || 0) / rowsPerPage)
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
    </>
  )
}

export default PlayerManagement
