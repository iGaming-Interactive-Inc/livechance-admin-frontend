import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomSelect from 'components/ui-kit/Select/index'
import { useBecomeAffiliatePartnerController } from './controller/useBecomeAffiliatePartnerController'
import CustomTextField from 'components/ui-kit/TextField/index'

const BecomeUserAffiliate = () => {
  const {
    t,
    loading,
    allAffiliatePartnersData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    // currencyFilterOption,
    sortingByFilterOption,
    sortingOrderFilterOption
  } = useBecomeAffiliatePartnerController()

  return (
    <>
      <PageHeader
        titleText={t('Affiliate Users')}
        subHeader={t('Become a Partner')}
      />

      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.search}
                onChange={e => handleFilters('search', e.target.value)}
                label={t('searchByName')}
                labeltype='filter'
                size='small'
              />
              <CustomSelect
                value={filters.sortingBy}
                onChange={e => handleFilters('sortingBy', e.target.value)}
                items={sortingByFilterOption}
                labeltype='filter'
                label={t('Sort By')}
              />
              <CustomSelect
                value={filters.sortingOrder}
                onChange={e => handleFilters('sortingOrder', e.target.value)}
                items={sortingOrderFilterOption}
                labeltype='filter'
                label={t('orderBy')}
              />
            </>
          )}
        />

        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={allAffiliatePartnersData && Math.ceil(Number(allAffiliatePartnersData.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
    </>
  )
}

export default BecomeUserAffiliate
