import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useGamesController } from './controller/useGamesController'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomDialog from 'components/ui-kit/Dialog/index'

const Games = () => {
  const {
    t,
    loading,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler,
    allGamesData,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    openDialog,
    handleDialogClose,
    updateStatusHandler
  } = useGamesController()
  return (
    <>
      <PageHeader titleText={t('games')} subHeader={t('gameManagement')} />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filters.name}
                onChange={(e) => handleFilters('name', e.target.value)}
                label={t('gameName')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.type}
                onChange={(e) => handleFilters('type', e.target.value)}
                label='Game Type'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.gameId}
                onChange={(e) => handleFilters('gameId', e.target.value)}
                label='Game ID'
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              />
              <CustomTextField
                value={filters.providerName}
                onChange={(e) => handleFilters('providerName', e.target.value)}
                label='Provider Name'
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filters.aggregatorName}
                onChange={(e) =>
                  handleFilters('aggregatorName', e.target.value)}
                label='Aggregator Name'
                labeltype='filter'
                size='small'
              />
            </>
          }
        />
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={
              allGamesData &&
              Math.ceil(Number(allGamesData.count || 0) / rowsPerPage)
            }
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={updateStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />
    </>
  )
}

export default Games
