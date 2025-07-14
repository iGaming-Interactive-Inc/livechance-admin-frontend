import { styled, Chip, DialogActions, DialogTitle } from '@mui/material'
import CustomButton from 'components/ui-kit/Button/index'

export const StyledChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.colors.navyBlue,
  width: 'fit-content',
  color: 'white',
  '& .MuiSvgIcon-root': {
    fill: 'white'
  }
}))

export const StyledGrid = styled('div')(({ gridcolumn, rowgap, ischips }) => ({
  display: 'grid',
  width: '100%',
  gridTemplateColumns: `repeat(auto-fill, ${gridcolumn})`,
  justifyContent: 'start',
  rowGap: rowgap,
  ...(ischips
    ? {
        columnGap: '10px',
        maxHeight: '225px',
        overflowY: 'scroll'
      }
    : {})
}))

export const StyledDialogActions = styled(DialogActions)(({ theme }) => ({
  padding: '5px',
  marginTop: '15px',
  justifyContent: 'start',
  display: 'flex'
}))

export const CustomResetButton = styled(CustomButton)(({ theme }) => ({
  minHeight: '10px',
  height: '35px',
  border: '0px',
  '&:hover': {
    border: '0px',
    backgroundColor: theme.colors.darkNavyBlue
  }
}))

export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  backgroundColor: theme.colors.darkNavyBlue,
  borderRadius: '8px'
}))

export const StyledContentDiv = styled('div')(({ theme }) => ({
  minHeight: '200px',
  [theme.breakpoints.down('md')]: {
    minHeight: '100px'
  }
}))
