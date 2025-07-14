import { TableCell, TableContainer, TableRow, styled } from '@mui/material'
import CustomSelect from '../Select/index'

export const StyledTableContainer = styled(TableContainer)(({ theme, loading }) => ({
  borderRadius: '5px',
  opacity: loading ? 0.5 : 1,
  boxShadow: 'none'
}))

export const StyledTableCell = styled(TableCell)(({ index, theme, cellin = 'body', type = 'default' }) => ({
  textAlign: 'center',
  borderRight: '1px solid #d0d0d0',
  fontWeight: cellin === 'header' ? 500 : 300,
  // maxWidth: '150px',
  borderBottom: 0,
  whiteSpace: 'break-spaces',
  // wordBreak: 'break-all',
  // // ...(cellin === 'header' && type === 'static' && { borderBottom: `2px solid ${theme.colors.black}` }),
  // // ...(cellin !== 'header' && { color: theme.colors.gunmetalBlue, padding: '5px 10px' }),
  // // paddingLeft: index === 0 ? '30px' : '10px',
  padding: '5px'
}))

export const StyledTableRow = styled(TableRow)(({ theme, loading }) => ({
  ...(loading ? { filter: 'blur(1.5px)' } : {}),
  '&:nth-of-type(even)': {
    backgroundColor: theme.palette.action.hover
  },
  textAlign: 'center',
  border: '1px solid #d0d0d0'
}))

export const StatusContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  gap: '8%',
  alignItems: 'center'
}))

export const LoaderContainer = styled('div')(({ theme, data }) => ({
  position: 'absolute',
  ...(data
    ? {
        top: '50%',
        left: '50%'
      }
    : {
        backgroundColor: 'white',
        width: '100%',
        textAlign: 'center'
      }
  )

}))

export const StyledFilterSelect = styled(CustomSelect)(({ theme }) => ({
  width: '100px',
  height: '30px'
}))

export const MessageContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  minHeight: '40px',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid #d0d0d0',
  borderTop: 'none'
}))
