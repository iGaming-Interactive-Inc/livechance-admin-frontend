import moment from 'moment'
import { isDate, isEmpty } from 'lodash'
import { Fragment } from 'react'
import { v4 as uuidv4 } from 'uuid'
import CustomTypography from 'components/ui-kit/Typography'
import { StyledChip, StyledFilterSection, StyledFilterSectionHeader, StyledResetButton } from './styles'

const DEFAULT_CHIPS_SIZE = 3

export const AppliedFilterChips = ({
  t,
  appliedFilters,
  resetAllFilters,
  filterSectionList,
  checkAppliedFilters,
  filterChipByIndex,
  removeChipFilters,
  handleFilterIndexChange,
  handleOpenFilterDialog,
  handleResetByTypeIndex
}) => {
  const getRemainingChipsCount = (index) =>
    Object.keys(appliedFilters).filter(key => (appliedFilters[key] && filterChipByIndex(index, key))).length - DEFAULT_CHIPS_SIZE

  return (
    <>
      {
      !isEmpty(appliedFilters)
        ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px', marginBottom: '10px' }}>
            <CustomTypography value={t('appliedFilters')} variant='h5' sx={{ fontWeight: 600 }} />
            <StyledResetButton
              variant='outlined'
              id='page-header-resetAll'
              size='small'
              onClick={resetAllFilters}
            >
              {t('resetAll')}
            </StyledResetButton>
          </div>)
        : <></>
}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, 300px)'
      }}
      >
        {
        filterSectionList.map((item) => (checkAppliedFilters(item.index)
          ? (
            <StyledFilterSection key={item.index} className='StyledFilterSection'>
              <StyledFilterSectionHeader className='StyledFilterSectionHeader'>
                <CustomTypography value={t(item.label)} variant='h6' />
                <StyledResetButton
                  size='small'
                  color='error'
                  onClick={() => handleResetByTypeIndex(item.index)}
                >
                  {t('reset')}
                </StyledResetButton>
              </StyledFilterSectionHeader>
              {
                Object.keys(appliedFilters)
                  .filter(key => appliedFilters[key] && filterChipByIndex(item.index, key))
                  .slice(0, DEFAULT_CHIPS_SIZE)
                  .map(key => (
                    <StyledChip
                      key={uuidv4()}
                      label={isDate(appliedFilters[key])
                        ? moment(appliedFilters[key]).format('MM/DD/YYYY')
                        : appliedFilters[key]}
                      onDelete={() => removeChipFilters(key)}
                      sx={{
                        marginRight: '10px',
                        marginBottom: '10px'
                      }}
                    />
                  ))
              }
              {
                Object.keys(appliedFilters).filter(key => (appliedFilters[key] && filterChipByIndex(item.index, key))).length > DEFAULT_CHIPS_SIZE
                  ? <StyledChip
                      key={uuidv4()}
                      onClick={(event) => {
                        handleOpenFilterDialog()
                        handleFilterIndexChange(event, item.index)
                      }}
                      label={`+${getRemainingChipsCount(item.index)} more`}
                      sx={{
                        marginRight: '10px',
                        marginBottom: '10px'
                      }}
                    />
                  : <></>
              }
            </StyledFilterSection>
            )
          : <Fragment key={item.index} />
        ))
      }
      </div>
    </>
  )
}
