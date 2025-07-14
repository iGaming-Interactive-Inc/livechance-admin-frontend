
import { ButtonGroup, IconButton } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import RestartAltIcon from '@mui/icons-material/RestartAlt'

const FilterSection = ({
  AllfilterFields,
  onSearchHandler,
  onResetFilterHandler,
  OtherActionComponent,
  DatePickerFields
}) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      margin: '10px 15px'
    }}
  >
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, 200px)',
        columnGap: '10px',
        width: '80%'
      }}
    >
      {AllfilterFields}
      <div className='date-picker-grid' display='flex' flexWrap='wrap' gap='12px'>
        {DatePickerFields}
      </div>
    </div>

    <div style={{
      display: 'inline-flex',
      columnGap: '10px',
      alignItems: 'center'
    }}
    >
      <ButtonGroup
        variant='outlined'
        aria-label='outlined primary button group'
        sx={{ columnGap: '10px' }}
      >
        <IconButton
          sx={{
            background: '#00a762',
            ':hover': {
              background: '#055e39'
            }
          }}
          onClick={onSearchHandler}
        >
          <SearchIcon sx={{ fill: '#fff' }} />
        </IconButton>

        <IconButton
          sx={{
            background: '#B40000',
            ':hover': {
              background: '#7e0101'
            }
          }}
          onClick={onResetFilterHandler}
        >
          <RestartAltIcon sx={{ fill: '#fff' }} />
        </IconButton>
      </ButtonGroup>
      {OtherActionComponent}
    </div>

  </div>
)

export default FilterSection
