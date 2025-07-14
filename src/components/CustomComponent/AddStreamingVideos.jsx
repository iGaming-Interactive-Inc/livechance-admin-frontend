import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import FormHelperText from '@mui/material/FormHelperText'
import UploadIcon from '@mui/icons-material/Upload'
import TextField from '@mui/material/TextField'

const supportedFormats = ['mp4']

const AddVideosSubcontent = ({
  addedVideos,
  setAddedVideos,
  maximumVideos,
  recommendedResolution,
  streamName,
  setStreamName
}) => {
  const [error, setError] = useState('')

  const fileChangedHandler = (event) => {
    setError('')
    const files = event.target.files
    const newVideos = Array.from(files)

    if (addedVideos.length + newVideos.length > maximumVideos) {
      setError(`Max ${maximumVideos} videos can be added.`)
    } else {
      const invalidFiles = newVideos.filter((file) => {
        const currentFileFormat = file.name.split('.').pop().toLowerCase()

        if (supportedFormats.indexOf(currentFileFormat) === -1) {
          setError('Only MP4 video format is allowed.')
          return true
        }

        return false
      })

      if (invalidFiles.length === 0) {
        setAddedVideos((prev) => [...prev, ...newVideos])
      }
    }
  }

  const removeVideo = (index) => {
    const updatedVideos = [...addedVideos]
    updatedVideos.splice(index, 1)
    setAddedVideos(updatedVideos)
  }

  return (
    <>
      <Grid container spacing={2} direction='row' justifyContent='center' alignItems='center'>
        <Grid item xs={12}>
          <TextField
            label='Stream Name'
            variant='outlined'
            value={streamName}
            onChange={(e) => setStreamName(e.target.value)}
            fullWidth
            margin='normal'
          />
        </Grid>

        {/* Only show the upload section if maximum videos are not reached */}
        {addedVideos?.length < maximumVideos && (
          <Grid item xs={12}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <label
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                <input
                  style={{ display: 'none' }}
                  type='file'
                  accept='video/mp4'
                  onChange={fileChangedHandler}
                  multiple
                />
                <UploadIcon fontSize='large' />
                <p style={{ textAlign: 'center' }}>Upload Videos</p>
              </label>
              {recommendedResolution && (
                <p style={{ textAlign: 'center' }}>Recommended Resolution: {recommendedResolution}</p>
              )}
              <FormHelperText sx={{ margin: '3px 14px 0' }} error={!!error}>
                {error}
              </FormHelperText>
            </div>
          </Grid>
        )}

        {/* Show the added videos */}
        {addedVideos &&
          addedVideos.map((video, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <video
                  controls
                  src={URL.createObjectURL(video)}
                  style={{
                    width: '200px',
                    height: '140px',
                    border: 'solid 1px black',
                    marginBottom: '12px',
                    marginTop: '10px'
                  }}
                >
                  Your browser does not support the video tag.
                </video>
                <Button variant='outlined' color='secondary' onClick={() => removeVideo(index)}>
                  Remove
                </Button>
              </div>
            </Grid>
          ))}
      </Grid>
    </>
  )
}

export default AddVideosSubcontent
