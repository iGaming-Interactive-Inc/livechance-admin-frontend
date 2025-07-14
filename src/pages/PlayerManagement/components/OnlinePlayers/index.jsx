import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'
// import CustomSelect from "components/ui-kit/Select/index";
import { useOnlinePlayerController } from './controller/useOnlinePlayersController'

const OnlinePlayer = () => {
  const {
    t,
    onlinePlayersColumns,
    filter,
    searchHandler,
    handleFilters,
    onResetFilterHandler,
    // gamesFilterOption,
    pageChangeHandler,
    currentPage,
    rowsPerPage,
    handleRowChange,
    currentPageRows,
    onlineUsersCount,
    loading
  } = useOnlinePlayerController()
  return (
    <>
      <PageHeader titleText={t('onlinePlayers')} subHeader={t('players')} />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={searchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={
            <>
              <CustomTextField
                value={filter.userId}
                onChange={(e) => handleFilters('userId', e.target.value)}
                label={t('playerId')}
                labeltype='filter'
                size='small'
                type='number'
                inputProps={{ min: 0 }}
              />
              <CustomTextField
                value={filter.userName}
                onChange={(e) => handleFilters('userName', e.target.value)}
                label={t('playerName')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filter.signInIp}
                onChange={(e) => handleFilters('signInIp', e.target.value)}
                label={t('lastLoginIp')}
                labeltype='filter'
                size='small'
              />
              <CustomTextField
                value={filter.level}
                onChange={(e) => handleFilters('level', e.target.value)}
                label={t('level')}
                labeltype='filter'
                size='small'
              />
              {/* <CustomSelect
                value={filter.game}
                onChange={(e) => handleFilters("game", e.target.value)}
                items={gamesFilterOption}
                labeltype="filter"
                label={t("game")}
              /> */}
            </>
          }
        />
        <Card elevation={0}>
          <div style={{ margin: '0 15px 10px' }}>
            <CustomTable
              keyname='id'
              loading={loading}
              rows={currentPageRows}
              header={onlinePlayersColumns}
              type='static'
              currentPage={currentPage + 1}
              totalPage={
                onlineUsersCount &&
                Math.ceil(Number(onlineUsersCount || 0) / rowsPerPage)
              }
              onPageChange={pageChangeHandler}
              rowsPerPage={rowsPerPage}
              onRowPerPageChange={handleRowChange}
            />
          </div>
        </Card>
      </Card>
    </>
  )
}

export default OnlinePlayer
