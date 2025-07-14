import PropTypes from 'prop-types'
import { memo, useState } from 'react'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'
import CustomTextField from '../TextField'

const CustomDateTimePicker = ({ label, type, value, onChange, ...otherProps }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DateTimePicker
        label={label}
        value={value}
        onChange={onChange}
        disablePast
        closeOnSelect
        ampm={false}
        onClose={() => {
          setIsOpen(false)
        }}
        open={isOpen}
        renderInput={(params) =>
          <CustomTextField
            required={false}
            labeltype={type}
            onClick={() => {
              setIsOpen(true)
            }}
            onKeyDown={(e) => {
              e.preventDefault()
            }}
            {...params}
            error={params.error === true ? 'error' : ''}
          />}
        {...otherProps}
      />
    </LocalizationProvider>
  )
}

CustomDateTimePicker.defaultProps = {
  label: 'Select Date & Time',
  type: 'default'
}

CustomDateTimePicker.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func
}

export default memo(CustomDateTimePicker)
