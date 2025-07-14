import { styled, ListItemText, ListItem } from '@mui/material'

export const LinkContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '10px',
  textDecoration: 'underline'
}))

export const StyledListItemText = styled(ListItemText)(({ theme, active }) => ({
  color: active ? theme.palette.primary.main : 'black',
  borderLeft: active
    ? `3px solid ${theme.palette.primary.main}`
    : `3px solid ${theme.colors.main}`,
  paddingLeft: '15px',
  '& .MuiTypography-root': {
    fontWeight: active ? 600 : 400
  }
}))

export const StyledListItem = styled(ListItem)(({ theme, active }) => ({
  paddingLeft: '15px'
}))
