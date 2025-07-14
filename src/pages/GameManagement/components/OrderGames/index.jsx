import { Card, Box } from '@mui/material'
import PageHeader from 'components/molecules/PageHeader/index'
// import CustomTextField from 'components/ui-kit/TextField/index'
// import FilterSection from 'components/molecules/FilterSection/index'
// import CustomSelect from 'components/ui-kit/Select/index'
import { useOrderGamesController } from './controller/useOrderGamesController'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import Checkbox from '@mui/material/Checkbox'
import Avatar from '@mui/material/Avatar'
import Grid from '@mui/material/Grid'
import { StyledFilterSelect } from 'components/ui-kit/Table/styles'
import { Pagination } from '@mui/lab/index'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import CustomButton from 'components/ui-kit/Button/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import CustomSelect from 'components/ui-kit/Select/index'

const rowSizes = [
  { id: 1, label: 15, value: 15 },
  { id: 2, label: 30, value: 30 },
  { id: 3, label: 50, value: 50 }
]

const OrderGames = () => {
  const {
    t,
    filters,
    handleFilters,
    handleOnSearch,
    handleOnResetFilter,
    casinoGames,
    currentPageRows,
    rowsPerPage,
    currentPage,
    handlePageChange,
    handleRowChange,
    // providerFilterOption,
    statusFilterOption,
    categoryFilterOption,
    onDragEnd,
    handleSave,
    isOrderChanged,
    handleToggle,
    checked,
    buttonLoading
  } = useOrderGamesController()

  const totalPage = casinoGames && Math.ceil(Number(casinoGames.count || 0) / rowsPerPage)

  return (
    <>
      <PageHeader titleText={t('games')} subHeader={t('gameManagement')} />
      <Card elevation={0}>
        <CustomButton
          variant='contained'
          color='primary'
          size='small'
          noWrap
          disabled={!isOrderChanged || buttonLoading}
          sx={{
            background: (theme) => theme.colors.shamrockGreen,
            py: 1
          }}
          onClick={handleSave}
          className='form-btn'
        >Save Order
        </CustomButton>
        <FilterSection
          onSearchHandler={handleOnSearch}
          onResetFilterHandler={handleOnResetFilter}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.gameName}
                onChange={(e) => handleFilters('gameName', e.target.value)}
                label={t('gameName')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.gameCategory}
                onChange={(e) => handleFilters('gameCategory', e.target.value)}
                items={categoryFilterOption}
                labeltype='filter'
                label={t('gameCategory')}
              />
              {/* <CustomSelect
                value={filters.gameCode}
                onChange={(e) => handleFilters('gameCode', e.target.value)}
                items={providerFilterOption}
                labeltype='filter'
                label={t('providerName')}
              /> */}
              <CustomSelect
                value={filters.status}
                onChange={(e) => handleFilters('status', e.target.value)}
                items={statusFilterOption}
                labeltype='filter'
                label={t('status')}
              />
            </>
          }
          OtherActionComponent={
            <CustomButton
              variant='contained'
              color='primary'
              size='small'
              noWrap
              disabled={!isOrderChanged || buttonLoading}
              sx={{
                background: (theme) => theme.colors.shamrockGreen,
                py: 1
              }}
              onClick={handleSave}
              className='form-btn'
            >{t('saveOrder')}
            </CustomButton>
          }
        />
      </Card>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <List dense sx={{ width: '100%', bgcolor: 'background.paper' }}>
              {currentPageRows?.map((value) => {
                const labelId = `checkbox-list-secondary-label-${value.id}`
                return (
                  <ListItem
                    key={value.id}
                    secondaryAction={
                      <Checkbox
                        edge='end'
                        onChange={handleToggle(value)}
                        checked={checked.findIndex(element => element.id === value.id) !== -1}
                        inputProps={{ 'aria-labelledby': labelId }}
                      />
            }
                    disablePadding
                  >
                    <ListItemButton>
                      <ListItemAvatar>
                        <Avatar
                          alt={value.name}
                          src={value.image}
                        />
                      </ListItemAvatar>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <ListItemText id={labelId} primary={value?.gameName} />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText id={labelId} primary={value?.gameCategory?.gameCategory} />
                        </Grid>
                      </Grid>
                    </ListItemButton>
                  </ListItem>
                )
              })}
            </List>
            {((currentPage + 1) && totalPage && handlePageChange)
              ? (
                <div style={{
                  display: 'flex',
                  justifyContent: 'end',
                  alignItems: 'center'
                }}
                >
                  <StyledFilterSelect
                    value={rowsPerPage}
                    onChange={handleRowChange}
                    items={rowSizes}
                    labeltype='none'
                    size='small'
                  />

                  <Pagination
                    sx={{ margin: '10px 10px' }}
                    page={currentPage + 1}
                    count={totalPage}
                    onChange={handlePageChange}
                  />
                </div>
                )
              : <></>}
          </Grid>
          <Grid item xs={12} md={6}>
            {checked?.length > 0 &&
              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId='list'>
                  {provided => (
                    <List
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      dense sx={{ width: '100%', bgcolor: 'background.paper' }}
                    >
                      {checked?.map((value, index) => {
                        const labelId = `checkbox-list-secondary-label-${value.id}`
                        return (
                          <Draggable draggableId={`id-${index}`} key={index} index={index}>
                            {provided => (
                              <ListItem
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              // key={value.id}
                                disablePadding
                                secondaryAction={
                                  <Checkbox
                                    edge='end'
                                    onChange={handleToggle(value)}
                                    checked={checked.findIndex(element => element.id === value.id) !== -1}
                                    inputProps={{ 'aria-labelledby': labelId }}
                                  />
}
                              >
                                <ListItemButton>
                                  <ListItemAvatar>
                                    <Avatar
                                      alt={value.name}
                                      src={value.image}
                                    />
                                  </ListItemAvatar>
                                  <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                      <ListItemText id={labelId} primary={value?.gameName} />
                                    </Grid>
                                    <Grid item xs={6}>
                                      <ListItemText id={labelId} primary={value?.gameCategory?.gameCategory} />
                                    </Grid>
                                  </Grid>
                                </ListItemButton>
                              </ListItem>)}
                          </Draggable>
                        )
                      })}
                      {provided.placeholder}
                    </List>)}
                </Droppable>
              </DragDropContext>}
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default OrderGames
