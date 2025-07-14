import React, { useState } from 'react'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import FormHelperText from '@mui/material/FormHelperText'
import UploadIcon from '@mui/icons-material/Upload'
const format = ['png', 'jpeg', 'jpg', 'gif']

const AddImageDialog = ({ addedImages, setAddedImages, maximumImage, recommendedImgResolution }) => {
  const [error, setError] = useState('')

  const fileChangedHandler = (event) => {
    setError('')
    const files = event.target.files
    const newImages = Array.from(files)

    if (addedImages.length + newImages.length > maximumImage) {
      setError(`Max ${maximumImage} images can be added.`)
    } else {
      const invalidFiles = newImages.filter((file) => {
        const currentFileSizeInKB = file.size / 1000
        const currentFileFormat = file.name.split('.').pop()
        const maxImgSizeInMB = maximumImage > 2 ? 1 : 2

        if (currentFileSizeInKB > 1024 * maxImgSizeInMB) {
          setError(`Image size must be less than ${maxImgSizeInMB} mb.`)
          return true
        }

        if (format.indexOf(currentFileFormat) === -1) {
          setError('Use png, jpeg, jpg, gif image format.')
          return true
        }

        return false
      })

      if (invalidFiles.length === 0) {
        setAddedImages((prev) => [...prev, ...newImages])
      }
    }
  }

  const removeImage = (index) => {
    const updatedImages = [...addedImages]
    updatedImages.splice(index, 1)
    setAddedImages(updatedImages)
  }

  return (
    <>
      <Grid container spacing={2} direction='row' justifyContent='center' alignItems='center'>
        {addedImages?.length < maximumImage &&
         (
           <Grid md={12} lg={12} item>
             <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <label
                 style={{
                   cursor: 'pointer'
                 }}
               >
                 <input
                   style={{ display: 'none' }}
                   type='file'
                   accept='image/*'
                   onChange={fileChangedHandler}
                   multiple
                 />
                 <UploadIcon fontSize='large' />
               </label>
               <p style={{ textAlign: 'center' }}>Upload Images</p>
               {recommendedImgResolution && (<p style={{ textAlign: 'center' }}>Recommended Image resolution {recommendedImgResolution}</p>)}
               <FormHelperText sx={{ margin: '3px 14px 0' }} error={error}>
                 {error}
               </FormHelperText>
             </div>

           </Grid>
         )}
        {!!addedImages && addedImages.map((img, index) => (
          <Grid md={6} lg={6} item key={index}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <img
                src={URL.createObjectURL(img)}
                alt={`Image ${index + 1}`}
                style={{
                  width: '140px',
                  height: '140px',
                  border: 'solid 1px black',
                  marginBottom: '12px',
                  marginTop: '10px'
                }}
              />
              <Button variant='outlined' color='secondary' onClick={() => removeImage(index)}>
                Remove
              </Button>
            </div>
          </Grid>
        ))}
      </Grid>
    </>
  )
}

export default AddImageDialog
