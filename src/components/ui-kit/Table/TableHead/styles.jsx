import { styled, TableHead } from '@mui/material'

export const StyledTableHead = styled(TableHead)(({ theme, type }) => ({
  border: '1px solid #d0d0d0',
  backgroundColor: theme.colors.black,
  // type === 'default'
  //   ? theme.colors.gunmetalBlue
  //   : theme.colors.main,
  '& .MuiTableCell-root': {
    color: theme.colors.white,
    // type === 'default'
    //   ? theme.colors.white
    //   : theme.colors.gunmetalBlue,
    fontWeight: 'bold'
  }
}))
