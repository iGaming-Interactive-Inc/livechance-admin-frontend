import { styled, Paper } from '@mui/material'
import CustomTypography from 'components/ui-kit/Typography'

export const ChangePasswordRootContainer = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  paddingLeft: '20px'
}))

export const HeadingRootContainer = styled('div')(({ theme }) => ({
  width: '100%'
}))

export const StyledPaper = styled(Paper)(() => ({
  display: 'block',
  width: 'fit-content',
  padding: '4%',
  marginTop: '20px',
  borderRadius: '15px',
  textAlign: 'center',
  maxWidth: '760px'
}))

export const StyledGrid = styled('div')({
  maxWidth: '760px',
  width: '700px'
})

export const StyledCustomTypography = styled(CustomTypography)(({ theme }) => ({
  marginBottom: '15px',
  display: 'block'
}))
