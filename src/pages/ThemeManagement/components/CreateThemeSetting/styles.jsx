import { styled, Select } from '@mui/material'

export const FormContainer = styled('form')(({ theme }) => ({
  display: 'grid',
  justifyContent: 'left',
  margin: '40px',
  textAlign: 'left'
}))

export const SingleFieldContainer = styled('div')({
  display: 'flex',
  width: '400px',
  justifyContent: 'space-between'
})

export const FontDropdown = styled(Select)({
  width: '150px',
  height: '30px'
})
