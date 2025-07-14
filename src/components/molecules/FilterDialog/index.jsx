import moment from 'moment'
import { isDate } from 'lodash'
import { v4 as uuidv4 } from 'uuid'
import CloseIcon from '@mui/icons-material/Close'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { DialogContent, Tabs, Tab, Grid, IconButton, Badge } from '@mui/material'
import CustomTypography from 'components/ui-kit/Typography'
import CustomButton from 'components/ui-kit/Button'
import CustomDialog from 'components/ui-kit/Dialog'
import { getValidFilters } from 'utils/common-function'
import { CustomResetButton, StyledChip, StyledContentDiv, StyledDialogActions, StyledDialogTitle, StyledGrid } from './styles'

const a11yProps = (index) => {
  return {
    id: `vertical-tab-${index}`,
    'aria-controls': `vertical-tabpanel-${index}`
  }
}

const TabPanel = (props) => {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Grid container sx={{ p: 1 }}>
          {children}
        </Grid>
      )}
    </div>
  )
}

const FilterDialog = ({
  openFilterDialog,
  handleClose,
  resetFilters,
  filters,
  t,
  onFilterHandler,
  appliedFilters,
  removeChipFilters,
  filterSectionList,
  checkAppliedFilters,
  filterChipByIndex,
  value,
  handleChange
}) => {
  const theme = useTheme()
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <CustomDialog
      dialogOpen={openFilterDialog}
      handleDialogClose={handleClose}
      fullWidth
      maxWidth='md'
    >
      <StyledDialogTitle id='alert-dialog-title'>
        <div>
          <CustomTypography
            sx={{
              color: 'white'
            }}
            value={t('advanceFilters')}
            variant='h4'
          />
        </div>
        <div>
          {
            Object.keys(getValidFilters(filters)).length
              ? (
                <CustomResetButton
                  variant='outlined'
                  size='medium'
                  onClick={resetFilters}
                >
                  <CustomTypography
                    value={t('resetAll')}
                    variant='h6'
                    sx={{ color: (theme) => theme.colors.darkYellow }}
                  />
                </CustomResetButton>)
              : <></>
          }
          <IconButton
            color='primary'
            aria-label='add an alarm'
            onClick={handleClose}
          >
            <CloseIcon sx={{ fill: 'white' }} />
          </IconButton>
        </div>
      </StyledDialogTitle>
      <DialogContent>
        <div style={{ padding: '12px' }}>
          <div>
            <CustomTypography
              sx={{
                color: (theme) => theme.colors.darkNavyBlue,
                fontWeight: 800
              }}
              value={t('setFilters')}
              variant='h5'
            />
          </div>
        </div>
        <Grid container>
          <Grid item xs={12} md={2}>
            <Tabs
              orientation={fullScreen ? 'horizontal' : 'vertical'}
              variant='scrollable'
              value={value}
              onChange={handleChange}
              aria-label='Vertical tabs example'
              sx={{ borderRight: 1, borderColor: 'divider' }}
            >
              {
                filterSectionList.map((item) => {
                  return (
                    <Tab
                      key={item.index}
                      label={
                        <Badge
                          invisible={!checkAppliedFilters(item.index)}
                          color='secondary'
                          variant='dot'
                          sx={{
                            '& .MuiBadge-dot': {
                              transform: 'scale(0.7) translate(100%, -50%)'
                            }
                          }}
                        >
                          {item.label}
                        </Badge>
                      }
                      {...a11yProps(item.index)}
                    />
                  )
                })
              }
            </Tabs>
          </Grid>
          <Grid
            item
            xs={12}
            md={Object.keys(getValidFilters(appliedFilters)).length ? 7 : 10}
            sx={{
              paddingLeft: '20px'
            }}
          >
            <StyledContentDiv>
              {
                filterSectionList.map((item) => {
                  return (
                    <TabPanel value={value} index={item.index} key={item.index}>
                      <StyledGrid gridcolumn='230px' rowgap='15px'>
                        {item.component}
                      </StyledGrid>
                    </TabPanel>
                  )
                })
              }
            </StyledContentDiv>
            <StyledDialogActions>
              <CustomButton
                variant='outlined'
                size='medium'
                id='dialog-apply'
                disabled={!Object.keys(getValidFilters(filters)).length}
                sx={{
                  minHeight: '10px',
                  height: '35px'
                }}
                onClick={() => onFilterHandler()}
              >
                {t('applyFilter')}
              </CustomButton>
            </StyledDialogActions>
          </Grid>
          {
            Object.keys(getValidFilters(appliedFilters)).length
              ? (
                <Grid
                  item xs={12} md={3} sx={{
                    paddingTop: '20px'
                  }}
                >
                  <StyledGrid gridcolumn='140px' rowgap='10px' ischips={1}>
                    {
                      Object.keys(appliedFilters)
                        .filter(key => appliedFilters[key] && filterChipByIndex(value, key))
                        .map(key => (
                          <StyledChip
                            key={uuidv4()}
                            label={
                              isDate(appliedFilters[key])
                                ? moment(appliedFilters[key]).format('MM/DD/YYYY')
                                : appliedFilters[key]
                            }
                            onDelete={() => removeChipFilters(key)}
                          />
                        ))
                    }
                  </StyledGrid>
                </Grid>
                )
              : <></>
          }
        </Grid>
      </DialogContent>
    </CustomDialog>
  )
}

export default FilterDialog
