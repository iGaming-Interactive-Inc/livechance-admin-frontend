import CustomTextField from 'components/ui-kit/TextField/index'
import React from 'react'

const RejectionContent = ({ rejectionReason, setRejectionReason }) => {
  const handleChange = (e) => {
    setRejectionReason(e.target.value)
  }
  return (
    <CustomTextField
      label='Comment'
      placeholder='Add Reason'
      variant='outlined'
      fullWidth
      id='comment'
      name='comment'
      required={false}
      value={rejectionReason}
      onChange={handleChange}
    />
  )
}

export default RejectionContent
