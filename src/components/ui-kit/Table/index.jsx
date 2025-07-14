import PropTypes from 'prop-types'
import { Pagination, Paper, Table, TableBody } from '@mui/material'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import CustomTableHeader from './TableHead'
import {
  LoaderContainer,
  MessageContainer,
  StyledFilterSelect,
  StyledTableCell,
  StyledTableContainer,
  StyledTableRow
} from './styles'
import CellType from './CellTable'
import { LOADER_TYPE } from 'utils/constants'
import AppLoader from '../AppLoader'
import { getTranslation } from 'helpers'

const rowSizes = [
  { id: 1, label: 10, value: 10 },
  { id: 2, label: 25, value: 25 },
  { id: 3, label: 50, value: 50 }
]

const CustomTable = ({
  header,
  rows,
  type,
  containerStyles,
  currentPage,
  totalPage,
  loading,
  rowsPerPage = 10,
  onRowPerPageChange = () => {},
  onPageChange,
  isDraggableRows,
  onDragEnd,
  keyname
}) => {
  return (
    <div style={{ position: 'relative' }}>
      <StyledTableContainer
        type={type}
        component={Paper}
        size='small'
        sx={{ ...containerStyles, maxHeight: isDraggableRows ? '600px' : '' }}
      >
        <Table aria-label='simple table'>
          <CustomTableHeader header={header} type={type} />
          {isDraggableRows
            ? (
              <>
                <DragDropContext onDragEnd={onDragEnd}>
                  <Droppable droppableId='list'>
                    {provided => (
                      <TableBody
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                      >
                        {/* <div> */}
                        {rows.length !== 0 &&
                            rows.map((row, index) => (
                              <Draggable draggableId={`id-${index}`} key={index} index={index}>
                                {provided => (
                                  <StyledTableRow
                                    // className='reorder-content'
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    key={row[keyname] || index}
                                    loading={loading ? 1 : 0}
                                  >
                                    {header.map((head, index) => (
                                      <StyledTableCell index={index} align='left' key={head.id}>
                                        <CellType column={head} row={row} />
                                      </StyledTableCell>
                                    ))}
                                  </StyledTableRow>
                                )}
                              </Draggable>
                            ))}
                        {/* </div> */}
                      </TableBody>
                    )}
                  </Droppable>
                </DragDropContext>
              </>)
            : (
              <TableBody>
                {rows.length !== 0 &&
              rows.map((row, index) => (
                <StyledTableRow key={row[keyname] || index} loading={loading ? 1 : 0}>
                  {header.map((head, index) => (
                    <StyledTableCell index={index} align='left' key={head.id}>
                      <CellType column={head} row={row} />
                    </StyledTableCell>
                  ))}
                </StyledTableRow>
              ))}
              </TableBody>)}
        </Table>
        {
          !loading && !rows.length &&
            <MessageContainer>
              {getTranslation('noDataAvailable')}
            </MessageContainer>
        }
        <LoaderContainer data={rows.length}>
          {loading && <AppLoader variant={LOADER_TYPE.SCALE} />}
        </LoaderContainer>
      </StyledTableContainer>
      {(currentPage && totalPage && onPageChange)
        ? (
          <div style={{
            display: 'flex',
            justifyContent: 'end',
            alignItems: 'center'
          }}
          >
            <StyledFilterSelect
              value={rowsPerPage}
              onChange={onRowPerPageChange}
              items={rowSizes}
              labeltype='none'
              size='small'
            />

            <Pagination
              sx={{ margin: '10px 10px' }}
              page={currentPage}
              count={totalPage}
              onChange={onPageChange}
            />
          </div>
          )
        : <></>}
    </div>
  )
}

export default CustomTable

CustomTable.defaultProps = {
  header: [],
  rows: [],
  type: 'default',
  loading: false,
  containerStyles: {},
  onPageChange: () => null
}

CustomTable.propTypes = {
  header: PropTypes.array.isRequired,
  rows: PropTypes.array.isRequired,
  type: PropTypes.oneOf(['static', 'default']),
  onPageChange: PropTypes.func,
  loading: PropTypes.bool,
  containerStyles: PropTypes.object,
  currentPage: PropTypes.number,
  totalPage: PropTypes.number
}
