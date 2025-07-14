import moment from 'moment'
import { styled, Table, TableCell, TableRow, TableBody, TableHead, Card, Typography } from '@mui/material'
import { LOADER_TYPE, ROUTE_PATHS } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import ManualDeposit from 'components/molecules/ManualDeposit'
import CustomButton from 'components/ui-kit/Button/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import CustomTable from 'components/ui-kit/Table/index'
import CustomSelect from 'components/ui-kit/Select/index'
import FilterSection from 'components/molecules/FilterSection/index'
import { useHostDetailsController } from './controller/useHostDetailsController'
import AllLiveStreamingManagement from '../LiveStreaming/index'

function CustomTabPanel (props) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  )
}

const HostDetails = () => {
  const {
    handleDialogClose,
    remove2FAHandler,
    setAmount,
    depositAmountHandler,
    setOpenManualDepositDialog,
    pageChangeHandler,
    handleRowChange,
    onSearchHandler,
    onResetFilterHandler,
    pageChangeHandlerForHostBets,
    handleRowChangeForHostBets,
    handleFilters,
    handleChange,
    handleFiltersForTipsTransactions,
    onSearchHandlerForHostTip,
    onResetFilterHandlerForHostTip,
    handleOpenDialogForCreateNew,
    handleCloseDialogForCreateNew,
    handleCreateNewLiveStream,
    setAddedVideos,
    setMeetingName,
    // handleRowChangeForLiveStreams,
    // pageChangeHandlerForLiveStreams,
    deleteStreamHandler,
    updateStatusHandler,
    handleDialogCloseForLiveStreams,
    value,
    t,
    hostId,
    navigate,
    hostDetail,
    playerDetailLoading,
    openDialog,
    amount,
    depositLoading,
    openManualDepositDialog,
    allHostTransactions,
    tableColumns,
    currentPageRows,
    currentPage,
    rowsPerPage,
    tableColumnsForHostBets,
    transactionTypeFilterOptions,
    currentPageRowsForHostBets,
    rowsPerPageForHostBets,
    loading,
    allHostBetTransactions,
    filtersForHostBet,
    filtersForHostTip,
    transactionTypeFilterOptionsForTip,
    openDialogCreateNew,
    meetingName,
    addedVideos,
    tableColumnsForLiveStreams,
    allLiveStreams,
    rowsPerPageForLiveStreams,
    currentPageRowsForLiveStreams,
    // currentPageForLiveStreams,
    openDialogForLiveStreams,
    loadingForLiveStreams,
    handleSettleHostTips,
    hostUnSettledTips
  } = useHostDetailsController()

  function a11yProps (index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    }
  }

  return (
    <>
      <PageHeader
        titleText='Hosts'
        subHeader={`Host/${hostId}/view`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.hosts) }}>
            {t('back')}
          </CustomButton>
      }
      />

      {
      playerDetailLoading
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={value} onChange={handleChange} variant='scrollable' scrollButtons='auto' aria-label='basic tabs example'>
                <Tab label='Host Details' {...a11yProps(0)} />
                <Tab label='Wallets' {...a11yProps(1)} />
                <Tab label='Host Bet Transactions' {...a11yProps(2)} />
                <Tab label='Host Tip Transactions' {...a11yProps(3)} />
                <Tab label='Host Live Streams' {...a11yProps(4)} />
              </Tabs>
            </Box>
            {/* Host details Tab */}
            <CustomTabPanel value={value} index={0}>
              <Card elevation={0}>
                {hostDetail &&
                  <div style={{ margin: '0 15px 10px' }}>
                    <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
                      <TableBody>
                        <TableRow>
                          <TableCell variant='head'>Id</TableCell>
                          <TableCell>{hostDetail.id}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Username</TableCell>
                          <TableCell>{hostDetail.userName}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Email</TableCell>
                          <TableCell>{hostDetail.email}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Email Verified</TableCell>
                          <TableCell>{hostDetail.emailVerified ? 'Yes' : 'No'}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Full Name</TableCell>
                          <TableCell>{[hostDetail.firstName, hostDetail.lastName].filter(Boolean).join(' ')}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Phone Number</TableCell>
                          <TableCell>{hostDetail.phone}</TableCell>
                        </TableRow>
                        {/* <TableRow>
                        <TableCell variant='head'>Blockchain Address</TableCell>
                        <TableCell>{hostDetail.ethereumAddress || '-'}</TableCell>
                      </TableRow> */}
                        <TableRow>
                          <TableCell variant='head'>Status</TableCell>
                          <TableCell>{hostDetail.active ? 'Active' : 'In-Active'}</TableCell>
                        </TableRow>
                        {/* <TableRow>
                        <TableCell variant='head'>MFA</TableCell>
                        <TableCell>{hostDetail.twoFactorEnabled ? 'Active' : 'In-Active'}</TableCell>
                      </TableRow> */}
                        <TableRow>
                          <TableCell variant='head'>Created At</TableCell>
                          <TableCell>{moment(hostDetail.createdAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Updated At</TableCell>
                          <TableCell>{moment(hostDetail.updatedAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell variant='head'>Actions</TableCell>
                          <TableCell>
                            <CustomButton
                              size='small'
                              onClick={() => {
                                navigate(`/host/${hostId}/edit`, { state: hostDetail })
                              }}
                            >
                              {t('Edit')}
                            </CustomButton>

                            {/* {
                            hostDetail.twoFactorEnabled &&
                              <CustomButton
                   s             size='small'
                                sx={{ marginLeft: '10px' }}
                                onClick={() => { setOpenDialog(true) }}
                              >
                                {t('Remove MFA')}
                              </CustomButton>
                          } */}

                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>}
              </Card>
            </CustomTabPanel>
            {/* Host Wallet details Tab */}
            <CustomTabPanel value={value} index={1}>
              <Card elevation={0}>
                {hostDetail &&
                  <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
                    <TableHead>
                      <TableRow>
                        <TableCell>Currency</TableCell>
                        <TableCell>Wallet Address</TableCell>
                        <TableCell>Wallet Id</TableCell>
                        <TableCell>Primary</TableCell>
                        <TableCell>Amount</TableCell>
                        {/* <TableCell>Action</TableCell> */}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {hostDetail?.hostWallets?.map(wallet => (
                        <TableRow key={wallet.id}>
                          <TableCell>{wallet?.currency?.name}</TableCell>
                          <TableCell>{wallet?.walletAddress}</TableCell>
                          <TableCell>{wallet?.walletId}</TableCell>
                          <TableCell>{wallet?.primary ? 'True' : 'False'}</TableCell>
                          <TableCell>{parseFloat(wallet?.amount).toFixed(6)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>}
              </Card>
            </CustomTabPanel>
            {/* Host Bet Transactions Tab */}
            <CustomTabPanel value={value} index={2}>
              <Card elevation={0}>
                <FilterSection
                  onSearchHandler={onSearchHandler}
                  onResetFilterHandler={onResetFilterHandler}
                  AllfilterFields={
                    <>
                      <CustomSelect
                        value={filtersForHostBet.transactionType}
                        onChange={(e) =>
                          handleFilters('transactionType', e.target.value)}
                        items={transactionTypeFilterOptions}
                        labeltype='filter'
                        label='Transaction Type'
                      />
                    </>
                  }
                />
                <div style={{ margin: '0 15px 10px' }}>
                  <CustomTable
                    keyname='id'
                    loading={loading}
                    rows={currentPageRowsForHostBets}
                    header={tableColumnsForHostBets}
                    type='static'
                    currentPage={currentPageRowsForHostBets + 1}
                    totalPage={allHostBetTransactions && Math.ceil(Number(allHostBetTransactions.count || 0) / rowsPerPageForHostBets)}
                    onPageChange={pageChangeHandlerForHostBets}
                    rowsPerPage={rowsPerPageForHostBets}
                    onRowPerPageChange={handleRowChangeForHostBets}
                  />
                </div>
              </Card>
            </CustomTabPanel>
            {/* Host Tips Transactions Tab */}
            <CustomTabPanel value={value} index={3}>
              <Card elevation={0}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 15px' }}>
                  <Typography variant='h5' gutterBottom>
                    Total tips Amount: {hostUnSettledTips}
                  </Typography>
                  <CustomButton
                    variant='contained'
                    color='primary'
                    onClick={() => {
                      handleSettleHostTips()
                    }}
                  >
                    Disburse Tips Payment
                  </CustomButton>
                </div>

                <FilterSection
                  onSearchHandler={onSearchHandlerForHostTip}
                  onResetFilterHandler={onResetFilterHandlerForHostTip}
                  AllfilterFields={
                    <>
                      <CustomSelect
                        value={filtersForHostTip.transactionType}
                        onChange={(e) =>
                          handleFiltersForTipsTransactions('transactionType', e.target.value)}
                        items={transactionTypeFilterOptionsForTip}
                        labeltype='filter'
                        label='Transaction Type'
                      />
                    </>
                  }
                />
                <CustomTable
                  keyname='id'
                  loading={playerDetailLoading}
                  rows={currentPageRows}
                  header={tableColumns}
                  type='static'
                  currentPage={currentPage + 1}
                  totalPage={allHostTransactions && Math.ceil(Number(allHostTransactions.count || 0) / rowsPerPage)}
                  onPageChange={pageChangeHandler}
                  rowsPerPage={rowsPerPage}
                  onRowPerPageChange={handleRowChange}
                />
              </Card>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={4}>
              <Card elevation={0}>
                <AllLiveStreamingManagement
                  t={t}
                  loading={loadingForLiveStreams}
                  allLiveStreams={allLiveStreams}
                  tableColumns={tableColumnsForLiveStreams}
                  currentPageRows={currentPageRowsForLiveStreams}
                  rowsPerPage={rowsPerPageForLiveStreams}
                  openDialog={openDialogForLiveStreams}
                  handleDialogClose={handleDialogCloseForLiveStreams}
                  updateStatusHandler={updateStatusHandler}
                  deleteStreamHandler={deleteStreamHandler}
                  openDialogCreateNew={openDialogCreateNew}
                  handleCreateNewLiveStream={handleCreateNewLiveStream}
                  handleOpenDialogForCreateNew={handleOpenDialogForCreateNew}
                  handleCloseDailogForCreateNew={handleCloseDialogForCreateNew}
                  addedVideos={addedVideos}
                  setAddedVideos={setAddedVideos}
                  meetingName={meetingName}
                  setMeetingName={setMeetingName}
                />
              </Card>
            </CustomTabPanel>
          </>
          )
    }
      <CustomDialog
        dialogOpen={openDialog}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={remove2FAHandler}
        title='Remove MFA'
        subContent='Are you sure you want to remove MFA of this player ?'
        buttonFirstString={t('cancel')}
        buttonSecondString={t('Remove')}
      />

      <ManualDeposit
        t={t}
        amount={amount}
        setAmount={setAmount}
        depositLoading={depositLoading}
        depositAmountHandler={depositAmountHandler}
        openManualDepositDialog={openManualDepositDialog}
        setOpenManualDepositDialog={setOpenManualDepositDialog}
      />
    </>
  )
}

export default HostDetails

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))
