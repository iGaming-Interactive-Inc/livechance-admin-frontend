import { useState } from 'react'
import moment from 'moment'
import { styled, Table, TableCell, IconButton, TableRow, TableHead, TableBody, Button, MenuItem, Select, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Grid, Card, CardHeader, Paper, TableContainer, FormControl, InputLabel } from '@mui/material'
import { LOADER_TYPE, ROUTE_PATHS, WalletFilterOptions } from 'utils/constants/index'
import PageHeader from 'components/molecules/PageHeader/index'
import ManualDeposit from 'components/molecules/ManualDeposit'
import CustomButton from 'components/ui-kit/Button/index'
import { usePlayerDetails } from './controller/usePlayerDetails'
import AppLoader from 'components/ui-kit/AppLoader/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import { MessageContainer } from 'components/ui-kit/Table/styles'
import CustomTable from 'components/ui-kit/Table/index'
import QuillEditor from 'components/ui-kit/QuillEditor/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomSelect from 'components/ui-kit/Select/index'
import SaveAltIcon from '@mui/icons-material/SaveAlt'
import CustomTextField from 'components/ui-kit/TextField/index'
import AllLiveStreamingManagement from './LiveStreaming/index'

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

const PlayerDetails = () => {
  const {
    t,
    userId,
    navigate,
    playerDetail,
    playerDetailLoading,
    remove2FAHandler,
    handleDialogClose,
    openDialog,
    setOpenDialog,
    amount,
    setAmount,
    // setSelectedWallet,
    depositLoading,
    depositAmountHandler,
    openManualDepositDialog,
    setOpenManualDepositDialog,
    tableColumns,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    currentPage,
    // setCurrentPageRows,
    // setCurrentPage,
    currentPageEmailRows,
    // setCurrentPageEmailRows,
    pageChangeHandler,
    allTransactionsData,
    handleCommentSubmit,
    handleCommentCancel,
    comments,
    setCommentDialogOpen,
    commentDialogOpen,
    setComments,
    balTransactions,
    playerComments,
    handleUpdateCommentStatus,
    showAddGroupsDialog,
    setShowAddGroupsDialog,
    selectedGroups,
    setSelectedGroups,
    predefinedGroups,
    handleConfirmGroups,
    showBalanceDialog,
    setShowBalanceDialog,
    balType,
    setBalType,
    reason,
    setReason,
    balAmount,
    setBalAmount,
    handleBalanceAmount,
    currentBonusPageRows,
    bonusTableColumns,
    currentBonusPage,
    individualPlayerBonuses,
    rowsBonusPerPage,
    bonusPageChangeHandler,
    handleBonusRowChange,
    playerBonuses,
    playerEmails,
    emailTableColumns,
    handleOpenDialog,
    isDialogOpen,
    handleCloseDialog,
    subject,
    handleSubjectChange,
    content,
    handleContentChange,
    handleSendEmail,
    loading,
    emailPageChangeHandler,
    handleEmailRowChange,
    bonusDialogOpen,
    setBonusDialogOpen,
    selectedTitle,
    setSelectedTitle,
    handleBonusAmountSubmit,
    setBonusAmount,
    handleBonusCancel,
    handleResetDialog,
    handleCloseResetDialog,
    resetDialogOpen,
    onSearchHandler,
    onResetFilterHandler,
    statusFilterOption,
    sortingByFilterOption,
    transactionTypeFilterOption,
    sortingOrderFilterOption,
    filters,
    handleFilters,
    onDownloadReport,
    playerCustomTransactions,
    customTableColumns,
    customCurrentPageRows,
    customCurrentPage,
    customRowsPerPage,
    // setCustomCurrentPage,
    // setCustomRowsPerPage,
    customPageChangeHandler,
    handleCustomRowChange,
    casinoFilters,
    handleCasinoFilters,
    onCasinoSearchHandler,
    onCasinoResetFilterHandler,
    allCasinoTransactions,
    casinoTableColumns,
    casinoCurrentPageRows,
    casinoRowsPerPage,
    casinoCurrentPage,
    casinoPageChangeHandler,
    casinoHandleRowChange,
    transactionTypeFilterOptions,
    actionTypeFilterOptions,
    handleWithdraw,
    handleKycToggle,
    currentAnnouncementRows,
    announcementsTableColumns,
    // currentAnnouncementPage,
    // allAnnouncementsData,
    // announcementRowsPerPage,
    // handleAnnouncementPageChange,
    // handleAnnouncementRowChange,
    setAnnouncementDialogOpen,
    announcementDialogOpen,
    handleAnnouncementCancel,
    announcementTitle,
    setAnnouncementTitle,
    handleAnnouncementSubmit,
    announcementsData,
    loadingForLiveStreams,
    tableColumnsForLiveStreams,
    allLiveStreams,
    rowsPerPageForLiveStreams,
    currentPageRowsForLiveStreams,
    openDialogForLiveStreams,
    // currentPageForLiveStreams,
    handleDialogCloseForLiveStreams,
    updateStatusHandler,
    deleteStreamHandler,
    openDialogCreateNew,
    handleCreateNewLiveStream,
    handleOpenDialogForCreateNew,
    handleCloseDialogForCreateNew,
    addedVideos,
    setAddedVideos,
    meetingName,
    setMeetingName,
    walletType,
    setWalletType
  } = usePlayerDetails()
  const [value, setValue] = useState(0)

  function a11yProps (index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    }
  }

  const handleChange = (e, newValue) => {
    setValue(newValue)
  }

  return (
    <>
      <PageHeader
        titleText='Players'
        subHeader={`Player/${userId}/view`}
        action={
          <CustomButton variant='contained' size='small' onClick={() => { navigate(ROUTE_PATHS.users) }}>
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
                  <Tab label='Player Details' {...a11yProps(0)} />
                  <Tab label='Wallets' {...a11yProps(1)} />
                  <Tab label='Favourite Games' {...a11yProps(2)} />
                  <Tab label='Payment Transactions' {...a11yProps(3)} />
                  <Tab label='Player Comments' {...a11yProps(4)} />
                  <Tab label='Groups' {...a11yProps(5)} />
                  <Tab label='Balance Adjustment' {...a11yProps(6)} />
                  <Tab label='Player Bonuses' {...a11yProps(7)} />
                  <Tab label='Email History' {...a11yProps(8)} />
                  <Tab label='Special Bonuses' {...a11yProps(9)} />
                  <Tab label='Custom Transactions' {...a11yProps(10)} />
                  <Tab label='Casino Transactions' {...a11yProps(11)} />
                  <Tab label='Announcements' {...a11yProps(12)} />
                  <Tab label='Live Streams' {...a11yProps(13)} />
                </Tabs>
              </Box>
              <CustomTabPanel value={value} index={0}>
                <Card elevation={0}>
                  {playerDetail &&
                    <div style={{ margin: '0 15px 10px' }}>
                      <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
                        <TableBody>
                          <TableRow>
                            <TableCell variant='head'>Id</TableCell>
                            <TableCell>{playerDetail.id}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>SumSub Applicant Id</TableCell>
                            <TableCell>{playerDetail.applicantId || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>VIP Level</TableCell>
                            <TableCell>{playerDetail.vipLevel}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Affiliated By</TableCell>
                            <TableCell>{playerDetail.affiliatedBy || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Username</TableCell>
                            <TableCell>{playerDetail.userName}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Email</TableCell>
                            <TableCell>{playerDetail.email}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Email Verified</TableCell>
                            <TableCell>{playerDetail.emailVerified ? 'Yes' : 'No'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Full Name</TableCell>
                            <TableCell>{[playerDetail.firstName, playerDetail.lastName].filter(Boolean).join(' ')}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Phone Number</TableCell>
                            <TableCell>{playerDetail.phone || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Last Login</TableCell>
                            <TableCell>{playerDetail.lastLogin || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Blockchain Address</TableCell>
                            <TableCell>{playerDetail.ethereumAddress || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>KYC Status</TableCell>
                            <TableCell>
                              {playerDetail.sumsubKycStatus?.basicKyc === 'completed' ? 'Approved' : (playerDetail.sumsubKycStatus?.basicKyc || 'Not Started')}
                              <CustomButton
                                size='small'
                                sx={{ marginLeft: '10px' }}
                                onClick={handleKycToggle}
                              >
                                {playerDetail.sumsubKycStatus?.basicKyc === 'completed' ? 'Reset KYC' : 'Approve KYC'}
                              </CustomButton>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Status</TableCell>
                            <TableCell>{playerDetail.active ? 'Active' : 'In-Active'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>MFA</TableCell>
                            <TableCell>{playerDetail.twoFactorEnabled ? 'Active' : 'In-Active'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Country</TableCell>
                            <TableCell>{playerDetail.country || '-'}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Created At</TableCell>
                            <TableCell>{moment(playerDetail.createdAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Updated At</TableCell>
                            <TableCell>{moment(playerDetail.updatedAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>Actions</TableCell>
                            <TableCell>
                              <CustomButton
                                size='small'
                                onClick={() => {
                                  navigate(`/users/${userId}/edit`, { state: playerDetail })
                                }}
                              >
                                {t('Edit')}
                              </CustomButton>

                              {
                                playerDetail.twoFactorEnabled &&
                                  <CustomButton
                                    size='small'
                                    sx={{ marginLeft: '10px' }}
                                    onClick={() => { setOpenDialog(true) }}
                                  >
                                    {t('Remove MFA')}
                                  </CustomButton>
                              }

                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell variant='head'>IsWithdrawEnabled</TableCell>
                            <TableCell>
                              <CustomButton
                                size='small'
                                onClick={() => handleWithdraw(userId)}
                              >
                                {playerDetail?.isWithdrawEnabled ? 'Withdraw Disabled' : 'Withdraw Enabled'}
                              </CustomButton>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>}
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <Card elevation={0}>
                  {playerDetail &&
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
                        {playerDetail.wallets.map(wallet => (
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
              <CustomTabPanel value={value} index={2}>
                <Card elevation={0}>
                  {/* <CardHeader title={'Casino Favourite Games'} /> */}
                  <Box className='card-table-box fix-height'>
                    <TableContainer component={Paper} style={{ boxShadow: 'none' }}>
                      {playerDetail && playerDetail.FavouriteGames && playerDetail.FavouriteGames.length > 0 &&
                        (
                          <Table size='small' aria-label='a dense table'>
                            <TableHead>
                              <TableRow>
                                <TableCell>Game Id</TableCell>
                                <TableCell>Game Name</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {playerDetail.FavouriteGames.map((game) => (
                                <TableRow key={game.CasinoGame.id}>
                                  <TableCell>{game.CasinoGame.id}</TableCell>
                                  <TableCell>{game.CasinoGame.gameName}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      {playerDetail && playerDetail.CustomFavouriteGames && playerDetail.CustomFavouriteGames.length > 0 &&
                        (
                          <Table size='small' aria-label='a dense table'>
                            <TableHead>
                              <TableRow>
                                <TableCell>Game Id</TableCell>
                                <TableCell>Game Name</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {playerDetail.CustomFavouriteGames.map((game) => (
                                <TableRow key={game.Game.id}>
                                  <TableCell>{game.Game.id}</TableCell>
                                  <TableCell>{game.Game.name}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      {playerDetail?.FavouriteGames?.length === 0 && playerDetail?.CustomFavouriteGames?.length === 0 &&
                        (
                          <MessageContainer>
                            No favourite games available
                          </MessageContainer>
                        )}
                    </TableContainer>
                  </Box>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={3}>
                <Card elevation={0}>
                  <CustomTable
                    keyname='id'
                    loading={playerDetailLoading}
                    rows={currentPageRows}
                    header={tableColumns}
                    type='static'
                    currentPage={currentPage + 1}
                    totalPage={allTransactionsData && Math.ceil(Number(allTransactionsData.count || 0) / rowsPerPage)}
                    onPageChange={pageChangeHandler}
                    rowsPerPage={rowsPerPage}
                    onRowPerPageChange={handleRowChange}
                  />
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={4}>
                <Card elevation={0}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Card elevation={0}>
                        <CardHeader title='Player Comments' />
                        <Box className='card-table-box fix-height'>
                          <TableContainer component={Paper} style={{ boxShadow: 'none' }}>
                            {playerDetail && (
                              <Table size='small' aria-label='a dense table'>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Comments</TableCell>
                                    <TableCell>Commented By</TableCell>
                                    <TableCell>Commented By Id</TableCell>
                                    <TableCell>Status</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {playerComments?.comments.map((comment) => (
                                    <TableRow key={comment.id}>
                                      <TableCell>
                                        <div>{comment.comments}</div>
                                      </TableCell>
                                      <TableCell>
                                        <div>{comment.commentedBy}</div>
                                      </TableCell>
                                      <TableCell>
                                        <div>{comment.commentedById}</div>
                                      </TableCell>
                                      <TableCell>
                                        <Button
                                          variant='contained'
                                          onClick={() => handleUpdateCommentStatus(comment.id)}
                                          style={{
                                            backgroundColor: comment.status === 'active' ? '#8BC34A' : '#EF5350',
                                            color: '#FFFFFF',
                                            minWidth: 'unset'
                                          }}
                                        >
                                          {comment.status === 'active' ? 'Active' : 'Inactive'}
                                        </Button>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                  <TableRow>
                                    <TableCell colSpan={4}>
                                      <Button
                                        color='primary'
                                        onClick={() => {
                                          setComments('')
                                          setCommentDialogOpen(true)
                                        }}
                                        style={{
                                          backgroundColor: '#308ed1',
                                          borderColor: '#308ed1',
                                          color: '#FFFFFF'
                                        }}
                                      >
                                        {t('Add Comment')}
                                      </Button>
                                      <Dialog open={commentDialogOpen} onClose={() => handleCommentCancel()}>
                                        <DialogTitle>{t('Add Comments')}</DialogTitle>
                                        <DialogContent>
                                          <TextField
                                            multiline
                                            rows={4}
                                            fullWidth
                                            variant='outlined'
                                            value={comments}
                                            onChange={(e) => setComments(e.target.value)}
                                          />
                                        </DialogContent>
                                        <DialogActions>
                                          <Button color='primary' onClick={() => handleCommentCancel()}>
                                            {t('Cancel')}
                                          </Button>
                                          <Button color='primary' onClick={() => handleCommentSubmit()}>
                                            {t('Submit')}
                                          </Button>
                                        </DialogActions>
                                      </Dialog>
                                    </TableCell>
                                  </TableRow>
                                </TableBody>
                              </Table>
                            )}
                          </TableContainer>
                        </Box>
                      </Card>
                    </Grid>
                  </Grid>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={5}>
                <Card elevation={0}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={12}>
                      <Card elevation={0}>
                        <CardHeader title='Groups' />
                        <Box className='card-table-box fix-height'>
                          <TableContainer component={Paper} style={{ boxShadow: 'none' }}>
                            {playerDetail && playerDetail.group && (
                              <Table size='small' aria-label='a dense table'>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Group</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {Object.entries(playerDetail.group)?.map(([groupId, groupName]) => (
                                    <TableRow key={groupId}>
                                      <TableCell>{groupName}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            )}
                          </TableContainer>
                          <Box style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                            <Button
                              color='primary'
                              onClick={() => {
                                setShowAddGroupsDialog(true)
                              }}
                              style={{
                                backgroundColor: '#308ed1',
                                borderColor: '#308ed1',
                                color: '#FFFFFF'
                              }}
                            >
                              Add Group
                            </Button>
                          </Box>
                        </Box>
                      </Card>
                      <Dialog open={showAddGroupsDialog} onClose={() => setShowAddGroupsDialog(false)}>
                        <DialogTitle>{t('selectGroups')}</DialogTitle>
                        <DialogContent>
                          <Select
                            multiple
                            value={selectedGroups}
                            onChange={(e) => setSelectedGroups(e.target.value)}
                            fullWidth
                          >
                            {predefinedGroups?.map((group) => (
                              <MenuItem key={group.id} value={group.id}>
                                {group.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </DialogContent>
                        <DialogActions>
                          <Button color='primary' onClick={() => setShowAddGroupsDialog(false)}>
                            {t('cancel')}
                          </Button>
                          <Button color='primary' onClick={handleConfirmGroups}>
                            {t('confirm')}
                          </Button>
                        </DialogActions>
                      </Dialog>
                    </Grid>
                  </Grid>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={6}>
                <Card elevation={0}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={12}>
                      <Card elevation={0}>
                        <CardHeader title='Balance Adjustment' />
                        <div>
                          <Button
                            color='primary'
                            onClick={() => {
                              setShowBalanceDialog(true)
                              setBalType('deposit')
                            }}
                            style={{
                              backgroundColor: '#308ed1',
                              borderColor: '#308ed1',
                              color: '#FFFFFF',
                              margin: '0 1rem'
                            }}
                          >
                            Withdraw
                          </Button>
                          <Button
                            color='primary'
                            onClick={() => {
                              setShowBalanceDialog(true)
                              setBalType('withdraw')
                            }}
                            style={{
                              backgroundColor: '#308ed1',
                              borderColor: '#308ed1',
                              color: '#FFFFFF'
                            }}
                          >
                            Deposit
                          </Button>
                        </div>
                        <Box className='card-table-box fix-height'>
                          <TableContainer component={Paper} style={{ boxShadow: 'none' }}>

                            <Table size='small' aria-label='a dense table'>
                              <TableHead>
                                <TableRow>
                                  <TableCell>Transaction Id</TableCell>
                                  <TableCell>Reason</TableCell>
                                  <TableCell>Actionee Id</TableCell>
                                  <TableCell>Created At</TableCell>
                                  <TableCell>Currency</TableCell>
                                  <TableCell>Amount</TableCell>
                                  <TableCell>Transaction Type</TableCell>
                                  <TableCell>Status</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {balTransactions?.rows?.map((item, i) => {
                                  return (
                                    <TableRow key={item?.transactionId}>
                                      <TableCell>{item?.transactionId}</TableCell>
                                      <TableCell>{item?.moreDetails?.reason}</TableCell>
                                      <TableCell>{item?.actioneeId}</TableCell>
                                      <TableCell>{item?.createdAt}</TableCell>
                                      <TableCell>{item?.primaryWallet?.currency?.code}</TableCell>
                                      <TableCell>{item?.amount}</TableCell>
                                      <TableCell>{item?.transactionType}</TableCell>
                                      <TableCell>{item?.status}</TableCell>
                                    </TableRow>
                                  )
                                })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Box>
                      </Card>
                      <Dialog open={showBalanceDialog} onClose={() => setShowBalanceDialog(false)}>
                        <DialogTitle>Add {balType === 'deposit' ? 'withdraw' : 'deposit'} Balance</DialogTitle>

                        <DialogContent>
                          <CustomSelect
                            value={walletType}
                            onChange={(e) => setWalletType(e.target.value)}
                            items={WalletFilterOptions}
                            labeltype='filter'
                            label={t('Wallet Type')}
                          />
                          <label>Amount</label>
                          <TextField
                            // multiline
                            // rows={4}
                            type='number'
                            fullWidth
                            variant='outlined'
                            value={balAmount}
                            onChange={(e) => setBalAmount(e.target.value)}
                          />
                          <label>Reason</label>
                          <TextField
                            fullWidth
                            variant='outlined'
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                          />
                        </DialogContent>
                        <DialogActions>
                          <Button color='primary' onClick={() => setShowBalanceDialog(false)}>
                            {t('cancel')}
                          </Button>
                          <Button color='primary' onClick={handleBalanceAmount}>
                            {t('confirm')}
                          </Button>
                        </DialogActions>
                      </Dialog>
                    </Grid>
                  </Grid>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={7}>
                <Card elevation={0}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Card elevation={0}>
                        <CardHeader title='Player Bonuses' />
                        <Box className='card-table-box fix-height'>
                          <CustomTable
                            keyname='id'
                            rows={currentBonusPageRows}
                            header={bonusTableColumns}
                            type='static'
                            currentPage={currentBonusPage + 1}
                            totalPage={
                              individualPlayerBonuses &&
                              Math.ceil(Number(individualPlayerBonuses.count || 0) / rowsBonusPerPage)
                            }
                            onPageChange={bonusPageChangeHandler}
                            rowsPerPage={rowsBonusPerPage}
                            onRowPerPageChange={handleBonusRowChange}
                          />
                        </Box>
                      </Card>
                    </Grid>
                  </Grid>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={8}>
                <Card elevation={0}>
                  <Grid container spacing={2}>
                    {playerEmails?.mailDetails
                      ? (
                        <>
                          <Grid item xs={12}>
                            <Card elevation={0}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <CardHeader title='Email History' />
                                <div>
                                  <CustomButton
                                    color='primary'
                                    onClick={handleResetDialog}
                                    style={{
                                      backgroundColor: '#308ed1',
                                      borderColor: '#308ed1',
                                      color: '#FFFFFF',
                                      marginRight: '1rem'
                                    }}
                                  >
                                    Send Reset Password
                                  </CustomButton>
                                  <CustomButton
                                    color='primary'
                                    onClick={handleOpenDialog}
                                    style={{
                                      backgroundColor: '#308ed1',
                                      borderColor: '#308ed1',
                                      color: '#FFFFFF',
                                      marginRight: '1rem'
                                    }}
                                  >
                                    Send New Email
                                  </CustomButton>
                                </div>
                              </Box>
                              <Dialog open={isDialogOpen} onClose={handleCloseDialog}>
                                <DialogTitle>Send Email</DialogTitle>
                                <DialogContent>
                                  <p>Subject</p>
                                  <TextField
                                    label='Enter subject'
                                    value={subject}
                                    onChange={handleSubjectChange}
                                    fullWidth
                                    margin='normal'
                                  />
                                  <div>
                                    <p>Content:</p>
                                    <QuillEditor value={content} onChange={handleContentChange} />
                                  </div>
                                </DialogContent>
                                <Box style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                                  <CustomButton
                                    variant='contained'
                                    disabled={!subject || !content}
                                    onClick={handleSendEmail}
                                    style={{ marginTop: '20px' }}
                                  >
                                    {loading
                                      ? (
                                        <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                                        )
                                      : (
                                        <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
                                        )}
                                  </CustomButton>
                                </Box>
                              </Dialog>
                              <Dialog open={resetDialogOpen} onClose={handleCloseResetDialog}>
                                <DialogTitle>Send Email</DialogTitle>
                                <DialogContent>
                                  <p>Subject</p>
                                  <TextField
                                    label='Enter subject'
                                    value={subject}
                                    onChange={handleSubjectChange}
                                    fullWidth
                                    margin='normal'
                                  />
                                  <div>
                                    <p>Content:</p>
                                    <QuillEditor value={content} onChange={handleContentChange} />
                                  </div>
                                </DialogContent>
                                <Box style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                                  <CustomButton
                                    variant='contained'
                                    disabled={!subject || !content}
                                    onClick={handleSendEmail}
                                    style={{ marginTop: '20px' }}
                                  >
                                    {loading
                                      ? (
                                        <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                                        )
                                      : (
                                        <CustomTypography sx={{ fontWeight: 'bold' }} value={t('Submit')} />
                                        )}
                                  </CustomButton>
                                </Box>
                              </Dialog>
                              <Box className='card-table-box'>
                                <CustomTable
                                  keyname='id'
                                  loading={loading}
                                  rows={currentPageEmailRows}
                                  header={emailTableColumns}
                                  type='static'
                                  currentPage={currentPage + 1}
                                  totalPage={playerEmails?.mailDetails && Math.ceil(Number(playerEmails?.mailDetails?.count || 0) / rowsPerPage)}
                                  onPageChange={handleEmailRowChange}
                                  rowsPerPage={rowsPerPage}
                                  onRowPerPageChange={emailPageChangeHandler}
                                />
                              </Box>
                            </Card>
                          </Grid>
                        </>
                        )
                      : null}
                  </Grid>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={9}>
                <Card elevation={0}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Card elevation={0}>
                        <CardHeader title={t('specialBonuses')} />
                        <Box className='card-table-box fix-height'>
                          <TableContainer component={Paper} style={{ boxShadow: 'none' }}>
                            {playerDetail && (
                              <Table size='small' aria-label='a dense table'>
                                <TableHead>
                                  <TableRow>
                                    <TableCell>{t('title')}</TableCell>
                                    <TableCell>{t('daysToClear')}</TableCell>
                                    <TableCell>{t('claimedCount')}</TableCell>
                                    <TableCell>{t('bonusAmount')}</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {playerBonuses?.rows.map((bonus) => (
                                    <TableRow key={bonus.id}>
                                      <TableCell>
                                        <div>{bonus.promotionTitle}</div>
                                      </TableCell>
                                      <TableCell>
                                        <div>{bonus.daysToClear}</div>
                                      </TableCell>
                                      <TableCell>
                                        <div>{bonus.claimedCount}</div>
                                      </TableCell>
                                      <TableCell>
                                        <div>{bonus.joiningBonusAmount}</div>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                  <TableRow>
                                    <TableCell colSpan={4}>
                                      <Button
                                        color='primary'
                                        onClick={() => {
                                          setBonusAmount('')
                                          setBonusDialogOpen(true)
                                        }}
                                        style={{
                                          backgroundColor: '#308ed1',
                                          borderColor: '#308ed1',
                                          color: '#FFFFFF'
                                        }}
                                      >
                                        {t('Send Bonus')}
                                      </Button>
                                      <Dialog open={bonusDialogOpen} onClose={() => handleBonusCancel()}>
                                        <DialogTitle>{t('Send Bonus')}</DialogTitle>
                                        <DialogContent style={{ paddingTop: '20px' }}>
                                          <FormControl fullWidth variant='outlined'>
                                            <InputLabel>{t('selectTitle')}</InputLabel>
                                            <Select
                                              value={selectedTitle}
                                              onChange={(e) => setSelectedTitle(e.target.value)}
                                              label='Select Title'
                                            >
                                              {playerBonuses?.rows.map((bonus) => (
                                                <MenuItem key={bonus.id} value={bonus.promotionTitle}>
                                                  {bonus.promotionTitle}
                                                </MenuItem>
                                              ))}
                                            </Select>
                                          </FormControl>
                                        </DialogContent>
                                        <DialogActions>
                                          <Button color='primary' onClick={() => handleBonusCancel()}>
                                            {t('Cancel')}
                                          </Button>
                                          <Button color='primary' onClick={() => handleBonusAmountSubmit()}>
                                            {t('Submit')}
                                          </Button>
                                        </DialogActions>
                                      </Dialog>
                                    </TableCell>
                                  </TableRow>
                                </TableBody>
                              </Table>
                            )}
                          </TableContainer>
                        </Box>
                      </Card>
                    </Grid>
                  </Grid>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={10}>
                <Card elevation={0}>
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
                          label={t('status')}
                        />
                        <CustomSelect
                          value={filters.transactionType}
                          onChange={e => handleFilters('transactionType', e.target.value)}
                          items={transactionTypeFilterOption}
                          labeltype='filter'
                          label={t('Transaction Type')}
                        />
                        <CustomSelect
                          value={filters.sortingBy}
                          onChange={e => handleFilters('sortingBy', e.target.value)}
                          items={sortingByFilterOption}
                          labeltype='filter'
                          label={t('Sort By')}
                        />
                        <CustomSelect
                          value={filters.sortingOrder}
                          onChange={e => handleFilters('sortingOrder', e.target.value)}
                          items={sortingOrderFilterOption}
                          labeltype='filter'
                          label={t('orderBy')}
                        />
                      </>
                    )}
                    OtherActionComponent={(
                      <IconButton
                        sx={{
                          background: '#4F46E5',
                          ':hover': {
                            background: '#1a147c'
                          }
                        }}
                        onClick={onDownloadReport}
                      >
                        <SaveAltIcon sx={{ fill: '#fff' }} />
                      </IconButton>
                    )}
                  />

                  <div style={{ margin: '0 15px 10px' }}>
                    <CustomTable
                      keyname='id'
                      // loading={loading}
                      rows={customCurrentPageRows}
                      header={customTableColumns}
                      type='static'
                      currentPage={customCurrentPage + 1}
                      totalPage={playerCustomTransactions && Math.ceil(Number(playerCustomTransactions.count || 0) / customRowsPerPage)}
                      onPageChange={customPageChangeHandler}
                      rowsPerPage={customRowsPerPage}
                      onRowPerPageChange={handleCustomRowChange}
                    />
                  </div>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={11}>
                <Card elevation={0}>
                  <FilterSection
                    onSearchHandler={onCasinoSearchHandler}
                    onResetFilterHandler={onCasinoResetFilterHandler}
                    AllfilterFields={
                      <>
                        <CustomTextField
                          value={casinoFilters.transactionId}
                          onChange={(e) => handleCasinoFilters('transactionId', e.target.value)}
                          label='Transaction ID'
                          labeltype='filter'
                          size='small'
                        />
                        <CustomTextField
                          value={casinoFilters.gameId}
                          onChange={(e) => handleCasinoFilters('gameId', e.target.value)}
                          label='Game ID'
                          labeltype='filter'
                          size='small'
                          type='number'
                          inputProps={{ min: 0 }}
                        />
                        <CustomTextField
                          value={casinoFilters.actioneeId}
                          onChange={(e) => handleCasinoFilters('actioneeId', e.target.value)}
                          label='Player ID'
                          labeltype='filter'
                          size='small'
                          type='number'
                          inputProps={{ min: 0 }}
                        />
                        <CustomTextField
                          value={casinoFilters.eventId}
                          onChange={(e) => handleCasinoFilters('eventId', e.target.value)}
                          label='Event ID'
                          labeltype='filter'
                          size='small'
                          type='number'
                          inputProps={{ min: 0 }}
                        />
                        <CustomSelect
                          value={casinoFilters.actionType}
                          onChange={(e) => handleCasinoFilters('actionType', e.target.value)}
                          items={actionTypeFilterOptions}
                          labeltype='filter'
                          label='Action Type'
                        />
                        <CustomSelect
                          value={casinoFilters.transactionType}
                          onChange={(e) =>
                            handleCasinoFilters('transactionType', e.target.value)}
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
                      rows={casinoCurrentPageRows}
                      header={casinoTableColumns}
                      type='static'
                      currentPage={casinoCurrentPage + 1}
                      totalPage={
                        allCasinoTransactions &&
                        Math.ceil(Number(allCasinoTransactions.count || 0) / casinoRowsPerPage)
                      }
                      onPageChange={casinoPageChangeHandler}
                      rowsPerPage={casinoRowsPerPage}
                      onRowPerPageChange={casinoHandleRowChange}
                    />
                  </div>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={12}>
                <Card elevation={0}>
                  {/* <FilterSection
                   onSearchHandler={handleOnSearch}
                   onResetFilterHandler={handleOnResetFilter}
                   AllfilterFields={(
                     <>
                       <CustomTextField
                         value={filters.search}
                         onChange={e => handleFilters('search', e.target.value)}
                         label={t('searchByTitle')}
                         labeltype='filter'
                         size='small'
                       />
                       <CustomSelect
                         value={filters.status}
                         onChange={e => handleFilters('status', e.target.value)}
                         items={announcementStatusFilterOption}
                         labeltype='filter'
                         label={t('status')}
                       />
                     </>
                   )}
                   OtherActionComponent={(
                     <CustomButton
                       variant='contained'
                       color='success'
                       size='small'
                       sx={{ background: (theme) => theme.colors.shamrockGreen }}
                       onClick={() => {
                         navigate(ROUTE_PATHS.createAnnouncement, {
                           replace: true
                         })
                       }}
                       className='form-btn'
                     >
                       <CustomTypography
                         sx={{ color: 'white', padding: '4px' }}
                         value='Create new'
                         variant='subtitle1'
                       />
                     </CustomButton>
                   )}
                 /> */}
                  <TableRow>
                    <TableCell colSpan={4}>
                      <Button
                        color='primary'
                        onClick={() => {
                          setAnnouncementDialogOpen(true)
                        }}
                        style={{
                          backgroundColor: '#308ed1',
                          borderColor: '#308ed1',
                          color: '#FFFFFF'
                        }}
                      >
                        {t('Send Announcement')}
                      </Button>
                      <Dialog open={announcementDialogOpen} onClose={() => handleAnnouncementCancel()}>
                        <DialogTitle>{t('Send Announcement')}</DialogTitle>
                        <DialogContent style={{ paddingTop: '20px' }}>
                          <FormControl fullWidth variant='outlined'>
                            <InputLabel>Announcement</InputLabel>
                            <Select
                              value={announcementTitle}
                              onChange={(e) => setAnnouncementTitle(e.target.value)}
                              label='Select Announcement'
                            >
                              {announcementsData?.rows?.map((announcement) => (
                                <MenuItem key={announcement.id} value={announcement.title}>
                                  {announcement.title}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </DialogContent>
                        <DialogActions>
                          <Button color='primary' onClick={() => handleAnnouncementCancel()}>
                            {t('Cancel')}
                          </Button>
                          <Button color='primary' onClick={() => handleAnnouncementSubmit()}>
                            {t('Submit')}
                          </Button>
                        </DialogActions>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                  <Box className='card-table-box'>
                    <CustomTable
                      keyname='id'
                      rows={currentAnnouncementRows}
                      header={announcementsTableColumns}
                      type='static'
                    // currentPage={currentAnnouncementPage + 1}
                    // totalPage={allAnnouncementsData && Math.ceil(Number(allAnnouncementsData.count || 0) / announcementRowsPerPage)}
                    // onPageChange={handleAnnouncementPageChange}
                    // rowsPerPage={announcementRowsPerPage}
                    // onRowPerPageChange={handleAnnouncementRowChange}
                    />
                  </Box>
                </Card>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={13}>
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
            // <Grid container spacing={2}>
            //   <Grid item xs={12} md={6}>
            //     <Card elevation={0}>
            //       <CardHeader title='Player details' />
            //       {playerDetail &&
            //         <div style={{ margin: '0 15px 10px' }}>
            //           <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
            //             <TableBody>
            //               <TableRow>
            //                 <TableCell variant='head'>Id</TableCell>
            //                 <TableCell>{playerDetail.id}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>VIP Level</TableCell>
            //                 <TableCell>{playerDetail.vipLevel}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Username</TableCell>
            //                 <TableCell>{playerDetail.userName}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Email</TableCell>
            //                 <TableCell>{playerDetail.email}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Email Verified</TableCell>
            //                 <TableCell>{playerDetail.emailVerified ? 'Yes' : 'No'}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Full Name</TableCell>
            //                 <TableCell>{[playerDetail.firstName, playerDetail.lastName].filter(Boolean).join(' ')}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Phone Number</TableCell>
            //                 <TableCell>{playerDetail.phone || '-'}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Last Login</TableCell>
            //                 <TableCell>{playerDetail.lastLogin || '-'}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Blockchain Address</TableCell>
            //                 <TableCell>{playerDetail.ethereumAddress || '-'}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Status</TableCell>
            //                 <TableCell>{playerDetail.active ? 'Active' : 'In-Active'}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>MFA</TableCell>
            //                 <TableCell>{playerDetail.twoFactorEnabled ? 'Active' : 'In-Active'}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Created At</TableCell>
            //                 <TableCell>{moment(playerDetail.createdAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Updated At</TableCell>
            //                 <TableCell>{moment(playerDetail.updatedAt).format('MMM D, YYYY HH:mm (UTC)')}</TableCell>
            //               </TableRow>
            //               <TableRow>
            //                 <TableCell variant='head'>Actions</TableCell>
            //                 <TableCell>
            //                   <CustomButton
            //                     size='small'
            //                     onClick={() => {
            //                       navigate(`/users/${userId}/edit`, { state: playerDetail })
            //                     }}
            //                   >
            //                     {t('Edit')}
            //                   </CustomButton>

        //                   {
        //                     playerDetail.twoFactorEnabled &&
        //                       <CustomButton
        //                         size='small'
        //                         sx={{ marginLeft: '10px' }}
        //                         onClick={() => { setOpenDialog(true) }}
        //                       >
        //                         {t('Remove MFA')}
        //                       </CustomButton>
        //                   }

        //                 </TableCell>
        //               </TableRow>
        //             </TableBody>
        //           </Table>
        //         </div>}
        //     </Card>
        //   </Grid>

        // <Grid item xs={12} md={6}>
        //   <Card elevation={0}>
        //     <CardHeader title='Wallets' />

            //     {playerDetail &&
            //       <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
            //         <TableHead>
            //           <TableRow>
            //             <TableCell>Currency</TableCell>
            //             <TableCell>Amount</TableCell>
            //             {/* <TableCell>Action</TableCell> */}
            //           </TableRow>
            //         </TableHead>
            //         <TableBody>
            //           {playerDetail.wallets.map(wallet => (
            //             <TableRow key={wallet.id}>
            //               <TableCell>{wallet.currency.name}</TableCell>
            //               <TableCell>{parseFloat(wallet.amount).toFixed(6)}</TableCell>
            //             </TableRow>
            //           ))}
            //         </TableBody>
            //       </Table>}
            //   </Card>
            // </Grid>
            // </Grid>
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

export default PlayerDetails

const StyledLoaderDiv = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
}))
