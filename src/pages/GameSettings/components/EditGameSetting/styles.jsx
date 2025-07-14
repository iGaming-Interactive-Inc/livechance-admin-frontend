import { styled } from '@mui/material'

export const FormContainer = styled('form')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  margin: '10px',
  textAlign: 'left',
  columnGap: '30px',
  flexWrap: 'wrap'
}))
