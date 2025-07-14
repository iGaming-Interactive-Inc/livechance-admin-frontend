import { styled } from '@mui/material'

export const FormContainer = styled('form')(({ theme }) => ({
  display: 'grid',
  justifyContent: 'center',
  margin: '40px',
  textAlign: 'left'
}))

export const SingleFieldContainer = styled('div')({
  display: 'flex',
  width: '480px',
  justifyContent: 'space-between'
})
