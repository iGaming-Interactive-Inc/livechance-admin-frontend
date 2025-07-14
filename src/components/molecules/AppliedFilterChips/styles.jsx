import { styled, Chip } from '@mui/material'
import CustomButton from 'components/ui-kit/Button'

export const StyledChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.colors.navyBlue,
  width: 'fit-content',
  color: 'white',
  '& .MuiSvgIcon-root': {
    fill: 'white'
  }
}))

export const StyledFilterSectionHeader = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  paddingBottom: '10px',
  alignItems: 'center'
})

export const StyledFilterSection = styled('div')({
  width: '300px',
  padding: '0px 15px 30px 10px'
})

export const StyledResetButton = styled(CustomButton)(({ theme }) => ({
  minHeight: '10px',
  height: '20px',
  minWidth: '50px',
  fontSize: '12px',
  fontWeight: 600,
  backgroundColor: theme.colors.main,
  borderColor: theme.colors.darkRed,
  color: theme.colors.darkRed,
  borderRadius: '2px',
  boxShadow: 0,
  '&:hover': {
    backgroundColor: theme.colors.darkRed,
    borderColor: theme.colors.darkRed,
    color: theme.colors.white,
    boxShadow: 0
  }
}))
