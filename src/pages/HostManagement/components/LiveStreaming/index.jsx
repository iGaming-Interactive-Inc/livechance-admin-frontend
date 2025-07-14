import { Card, CardHeader } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import CustomButton from 'components/ui-kit/Button/index'
import CustomDialog from 'components/ui-kit/Dialog/index'
import AddVideoDialog from 'components/CustomComponent/AddVideoDialog'
// import NumericTimePicker from 'components/CustomTimePicker/index'
// import { useState } from 'react'

const AllLiveStreamingManagement = ({
  t,
  loading,
  allLiveStreams,
  tableColumns,
  currentPageRows,
  rowsPerPage,
  currentPage,
  pageChangeHandler,
  handleRowChange,
  openDialog,
  handleDialogClose,
  updateStatusHandler,
  deleteStreamHandler,
  openDialogCreateNew,
  handleCreateNewLiveStream,
  handleOpenDialogForCreateNew,
  handleCloseDailogForCreateNew,
  addedVideos,
  setAddedVideos,
  meetingName,
  setMeetingName
}) => {
  // const [hours, setHours] = useState(0)
  // const [minutes, setMinutes] = useState(0)

  // const handleTimeChange = (newHours, newMinutes) => {
  //   setHours(newHours)
  //   setMinutes(newMinutes)
  // }
  return (
    <>
      <Card elevation={0}>
        <CardHeader
          action={
            <CustomButton
              variant='contained'
              color='success'
              size='small'
              disabled={allLiveStreams && allLiveStreams?.rows?.length}
              sx={{
                marginBottom: '20px',
                marginLeft: '20px',
                marginRight: '8px',
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => {
                handleOpenDialogForCreateNew()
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
          />
        </div>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={
          openDialog.isDeleteBtn ? deleteStreamHandler : updateStatusHandler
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
        handleAgreeConfirm={handleCreateNewLiveStream}
        title='Upload New Stream'
        subContent={
          <>
            <AddVideoDialog
              addedVideos={addedVideos}
              setAddedVideos={setAddedVideos}
              maximumVideos={1}
              recommendedResolution='1026 × 968 px'
              streamName={meetingName}
              setStreamName={setMeetingName}
            />
            {/* <NumericTimePicker
              hours={hours}
              minutes={minutes}
              onTimeChange={handleTimeChange}
            /> */}
          </>
        }
        buttonFirstString={t('cancel')}
        buttonSecondString='Submit'
        agreeButtonLoading={loading}
        disableSecondButton={!meetingName || addedVideos.length === 0}
      />

    </>
  )
}

export default AllLiveStreamingManagement
