import React from 'react'
import PropTypes from 'prop-types'
import { StyledTooltip } from './styles'

const CustomTooltip = ({ title, arrow, enable, children, type, ...otherProps }) => (
  enable
    ? (
      <StyledTooltip
        title={title}
        arrow={arrow}
        type={type}
        {...otherProps}
      >
        {children}
      </StyledTooltip>
      )
    : children
)

export default CustomTooltip

CustomTooltip.defaultProps = {
  title: '',
  arrow: true,
  type: 'default',
  enable: true
}

CustomTooltip.propTypes = {
  title: PropTypes.string.isRequired,
  arrow: PropTypes.bool,
  enable: PropTypes.bool,
  children: PropTypes.element.isRequired,
  type: PropTypes.oneOf(['default', 'error'])
}
