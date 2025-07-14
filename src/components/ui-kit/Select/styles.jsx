import { MenuItem, Select, styled } from '@mui/material'

export const StyledSelect = styled(Select)(({ theme, type }) => ({
  borderRadius: '3px',
  border: 0,
  '& .MuiInputBase-input': {
    padding: type !== 'filter' ? 12 : 4
  },
  '& .MuiSelect-select': {
    fontSize: type === 'filter' ? 12 : 16
  },
  '& .MuiOutlinedInput-notchedOutline': {
    ...(type === 'filter' ? { border: 0, borderRadius: '3px' } : {})
  },
  '&.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
    borderWidth: '1px'
  },
  '&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline ': {
    borderColor: theme.palette.primary.main,
    borderWidth: '1px'
  },
  ...(type === 'filter' ? { background: theme.colors.grey300 } : {})
}))

export const StyledMenuItem = styled(MenuItem)(({ theme, styledvariant, type }) => {
  let color = theme.colors.black; let hoverBackgroundColor = theme.palette.primary.main; let hoverColor = theme.colors.white
  if (styledvariant === 'light') {
    color = theme.palette.primary.light
    hoverBackgroundColor = 'rgba(0, 0, 0, 0.04)'
    hoverColor = theme.palette.primary.light
  }

  return ({
    '&.MuiMenuItem-root': {
      display: 'flex',
      justifyContent: 'center',
      margin: '6px',
      ml: type !== 'filter' ? 26 : 0,
      fontSize: type === 'filter' ? 12 : 16,
      marginRight: type !== 'filter' ? 26 : 3,
      marginLeft: type !== 'filter' ? 26 : 3,
      borderRadius: '22px',
      color: color,
      '&:hover': {
        background: hoverBackgroundColor,
        color: hoverColor
      }
    }
    // '&.MuiMenuItem-root.Mui-selected': {
    //   background: theme.palette.primary.main,
    //   color: (theme) => theme.colors.white,
    //   borderRadius: '22px'
    // }
  })
})
