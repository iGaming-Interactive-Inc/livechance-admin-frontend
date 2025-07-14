import React from 'react'
import PropTypes from 'prop-types'
import { StyledFormControlLabel, StyledSwitch } from './styles'

const CustomSwitch = ({
  checked,
  onChange,
  label,
  labelPlacement,
  colortype,
  ...otherProps
}) => {
  let color = 'error'
  if (colortype === 'default') {
    if (checked) {
      color = 'success'
    }
  } else if (colortype === 'opposite') {
    if (checked) {
      color = 'error'
    } else {
      color = 'success'
    }
  }

  return (
    (label && labelPlacement)
      ? (
        <StyledFormControlLabel
          checked={checked}
          control={
            <StyledSwitch
              checked={checked}
              onChange={onChange}
              colortype={colortype}
              color={color}
              {...otherProps}
            />
        }
          label={label}
          labelPlacement={labelPlacement}
        />
        )
      : (
        <StyledSwitch
          checked={checked}
          onChange={onChange}
          colortype={colortype}
          color={color}
          {...otherProps}
        />
        )
  )
}

export default CustomSwitch

CustomSwitch.defaultProps = {
  size: 'medium',
  disabled: false,
  onChange: () => {},
  label: '',
  colortype: 'default',
  checked: false
}

CustomSwitch.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  checked: PropTypes.bool,
  labelPlacement: PropTypes.oneOf(['bottom', 'end', 'start', 'top']),
  label: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  colortype: PropTypes.oneOf(['default', 'opposite'])
}
