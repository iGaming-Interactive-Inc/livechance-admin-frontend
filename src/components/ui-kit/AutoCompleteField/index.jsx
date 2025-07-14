import PropTypes from 'prop-types'
import { Autocomplete } from '@mui/material'
import CustomTextField from '../TextField'
import { getTranslation } from 'helpers'

const AutoCompleteField = ({
  id,
  menuItems,
  onHandleChange,
  value,
  error,
  helperText,
  label,
  handleChange,
  enablevalidation,
  name,
  ...otherProps
}) => {
  return (
    <Autocomplete
      id={id}
      options={menuItems}
      getOptionLabel={(option) => option.label || ''}
      onChange={(e, value) => onHandleChange(value)}
      isOptionEqualToValue={(option) => option.value === value}
      value={menuItems.find(item => item.value === value && item.label) || ''}
      renderInput={(params) => {
        return (
          <CustomTextField
            fullWidth
            size='medium'
            id={id}
            name={name}
            variant='outlined'
            label={label}
            value={value}
            onChange={handleChange}
            helperText={helperText}
            placeholder={getTranslation('pleaseSelect')}
            enablevalidation={enablevalidation}
            error={error}
            {...params}
          />
        )
      }}
      {...otherProps}
    />
  )
}

AutoCompleteField.defaultProps = {
  menuItems: [{
    label: 'default',
    value: 'default'
  }],
  value: '',
  helperText: '',
  onHandleChange: () => {},
  handleChange: () => {}
}

AutoCompleteField.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string,
  label: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  value: PropTypes.string.isRequired,
  menuItems: PropTypes.arrayOf(PropTypes.object),
  enablevalidation: PropTypes.bool,
  onHandleChange: PropTypes.func.isRequired,
  handleChange: PropTypes.func.isRequired
}

export default AutoCompleteField
