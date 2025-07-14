import React from 'react'
import PropTypes from 'prop-types'
import { FormControl, FormHelperText } from '@mui/material'
import { StyledMenuItem, StyledSelect } from './styles'
import LabelContainer from 'components/ui-kit/LabelContainer'
import { getTranslation } from 'helpers'

const CustomSelect = ({
  label, error, onChange, items, value, styledvariant, labeltype, formControlStyle, disabled, helperText,
  ...otherProps
}) => (

  <LabelContainer type={labeltype} label={label}>
    <FormControl
      sx={
        formControlStyle || ({
          m: 1,
          ...(labeltype !== 'none'
            ? {
                minWidth: labeltype === 'filter' ? 200 : 317,
                minHeight: labeltype === 'filter' ? 31 : 46
              }
            : {
                height: 30
              }),
          margin: 0,
          backgroundColor: (theme) => labeltype !== 'filter' ? theme.colors.white : theme.colors.lighterGrey
        })
      }
      error={error}
      size='small'
    >
      <StyledSelect
        value={value}
        onChange={onChange}
        displayEmpty
        inputProps={{ 'aria-label': 'Without label' }}
        type={labeltype}
        disabled={disabled}
        MenuProps={{
          style: {
            maxHeight: '240px'
          }
        }}
        {...otherProps}
      >
        <StyledMenuItem type={labeltype} styledvariant={styledvariant} key={0} value='' disabled>
          {getTranslation('pleaseSelect')}
        </StyledMenuItem>
        {items?.map((item) => (
          <StyledMenuItem type={labeltype} styledvariant={styledvariant} id={item.value} key={item.id} value={item.value}>
            {item.label}
          </StyledMenuItem>
        ))}
      </StyledSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  </LabelContainer>
)

export default CustomSelect

CustomSelect.defaultProps = {
  label: null,
  value: '',
  items: null,
  styledvariant: 'default',
  labeltype: 'default',
  formControlStyle: null,
  disabled: false,
  error: false
}

CustomSelect.propTypes = {
  label: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(PropTypes.object),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  labeltype: PropTypes.oneOf(['filter', 'default', 'none']),
  styledvariant: PropTypes.oneOf(['light', 'default']),
  formControlStyle: PropTypes.object,
  disabled: PropTypes.bool,
  error: PropTypes.bool,
  helperText: PropTypes.string
}
