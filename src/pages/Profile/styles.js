import { styled, Paper, Grid, IconButton } from '@mui/material'
import CustomTypography from 'components/ui-kit/Typography'

export const RootContainer = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  paddingLeft: '20px'
}))

export const StyledPaper = styled(Paper)(({ loader }) => ({
  display: loader ? 'flex' : 'block',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '220px',
  padding: '25px',
  marginTop: '20px',
  borderRadius: '15px',
  // margin: 'auto',
  textAlign: 'center',
  maxWidth: '700px'
}))

export const StyledCustomTypography = styled(CustomTypography)(({ theme }) => ({
  marginBottom: '15px',
  margin: 'auto',
  width: 'fit-content',
  display: 'block'
}))

export const StyledGridItem = styled(Grid)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'start'
}))

export const StyledProfileGridItem = styled(Grid)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center'
}))

export const GridItem = styled(Grid)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  [theme.breakpoints.down('md')]: {
    justifyContent: 'center'
  }
}))

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: '2px',
  top: '6px'
}))
