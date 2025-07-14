import { IconButton, Menu, MenuItem, styled } from '@mui/material'

export const StyledMenu = styled(Menu)(({ theme, mt }) => ({
  marginTop: mt || 0
}))

export const StyledMenuItem = styled(MenuItem)(({ theme, width }) => ({
  width: width || 0,
  '&.MuiMenuItem-root': {
    display: 'flex',
    justifyContent: 'center',
    color: theme.palette.primary.light
  }
}))

export const StyledIconButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop?.open !== 'open'
})(({ theme, open, mr }) => ({
  borderRadius: 0,
  padding: 0,
  backgroundColor: theme.colors.black,
  '&:hover': {
    backgroundColor: theme.colors.grey500
  },
  ...(open && { display: 'none' })
}))

export const StyledProfileDiv = styled('div')(({ theme }) => ({
  maxWidth: '170px',
  minWidth: '90px',
  padding: 5,
  border: 'none',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderRadius: '50px',
  backgroundColor: 'none',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: theme.colors.grey300
  }
}))

export const RightSideOptionContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  columnGap: '10px'
}))

export const StyledNameDiv = styled('div')(({ theme }) => ({
  padding: '0px 3px 0px 3px',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  maxWidth: '100px'
}))
