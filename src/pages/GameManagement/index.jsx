import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useCustomGamesController } from './controller/useCustomGamesController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'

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
  } = useCustomGamesController()
  return (
    <>
      <PageHeader
        titleText={t('customGames')}
        subHeader={t('gameManagement')}
      />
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
            </>
          }
          // OtherActionComponent={
          //   <CustomButton
          //     variant="contained"
          //     color="success"
          //     size="small"
          //     sx={{
          //       background: (theme) => theme.colors.shamrockGreen,
          //     }}
          //     onClick={() => {
          //       navigate(ROUTE_PATHS.createRole, {
          //         replace: true,
          //       });
          //     }}
          //   >
          //     <CustomTypography
          //       sx={{ color: "white", padding: "4px" }}
          //       value={t("createNew")}
          //       variant="subtitle1"
          //     />
          //   </CustomButton>
          // }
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
