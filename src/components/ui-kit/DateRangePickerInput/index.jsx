import React from 'react'
import PropTypes from 'prop-types'
import AdapterDateFns from '@mui/lab/AdapterDateFns'
import LocalizationProvider from '@mui/lab/LocalizationProvider'
import DateRangePicker from '@mui/lab/DateRangePicker'
import CustomTextField from 'components/ui-kit/TextField/index'
import { Divider } from '@mui/material'

const DateRangePickerInput = ({ startText, endText, type, value, onChange, ...otherProps }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div style={{ width: '500px' }}>
        <DateRangePicker
          calendars={2}
          value={value}
          startText={startText}
          endText={endText}
          onChange={onChange}
          renderInput={(startProps, endProps) => {
            delete startProps.ref
            delete endProps.ref
            return (
              <>
                <CustomTextField
                  size='small'
                  labeltype={type}
                  {...startProps}
                  onKeyDown={(e) => {
                    e.preventDefault()
                  }}
                />
                <Divider orientation='vertical' />
                {/* <Box sx={{ mx: 2 }}> to </Box> */}
                <CustomTextField
                  size='small'
                  labeltype={type}
                  {...endProps}
                  onKeyDown={(e) => {
                    e.preventDefault()
                  }}
                />
              </>
            )
          }}
          {...otherProps}
        />
      </div>
    </LocalizationProvider>
  )
}

DateRangePickerInput.defaultProps = {
  startText: 'startDate',
  endText: 'endDate',
  type: 'default'
}

DateRangePickerInput.propTypes = {
  title: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired
}

export default DateRangePickerInput
