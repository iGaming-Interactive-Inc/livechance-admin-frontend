import PropTypes from 'prop-types'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import CustomTextField from '../TextField'
import { memo, useState } from 'react'

const CustomDatePicker = ({ label, type, value, onChange, minDate, maxDate, ...otherProps }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePicker
        label={label}
        value={value}
        onChange={onChange}
        maxDate={maxDate}
        minDate={minDate}
        showToolbar={false}
        onClose={() => {
          setIsOpen(false)
        }}
        open={isOpen}
        renderInput={(params) =>
          <CustomTextField
            sx={{
              width: '200px',
              height: '31px'
            }}
            labeltype={type}
            size='small'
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

CustomDatePicker.defaultProps = {
  label: 'Select Date',
  type: 'default'
}

CustomDatePicker.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.instanceOf(Date),
  onChange: PropTypes.func
}

export default memo(CustomDatePicker)
