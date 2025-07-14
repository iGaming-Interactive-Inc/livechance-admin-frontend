import React from 'react'
import { Card, styled, Box, Grid } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { LOADER_TYPE } from 'utils/constants/index'
// import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import CustomTypography from 'components/ui-kit/Typography/index'
import AppLoader from 'components/ui-kit/AppLoader/index'
// import DateRangePickerInput from 'components/ui-kit/DateRangePickerInput/index'
import { useDashboardController } from './useDashboardController'
// import FilterSection from 'components/molecules/FilterSection/index'
// const oddData = [
//   {
//     default: '0'
//   }
// ]

// const oddColumns = [
//   {
//     id: uuidv4(),
//     label: 'Date',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Game Profit',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'System profit and loss',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Num of New Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Num of Activity Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Num of Recharge Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Amount of Recharge',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Num of New Recharge Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Recharge Rate of New Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Num of Withdraw Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Amount of Withdraw',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Recharge Rate of New Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Num of Withdraw Player',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   },
//   {
//     id: uuidv4(),
//     label: 'Amount of Withdraw',
//     value: 'default',
//     type: TABLE_CELL_TYPE.text
//   }
// ]

const Dashboard = () => {
  const { t } = useTranslation()
  const { loading, players, financialReport, pAndLreport } =
    useDashboardController()
  // const [value, setValue] = useState([null, null])
  // const onDatePicked = (newValue) => {
  //   setValue(newValue)
  // }

  return (
    <>
      <PageHeader titleText={t('dashboard')} />
      {loading
        ? (
          <StyledLoaderDiv>
            <AppLoader variant={LOADER_TYPE.SCALE} />
          </StyledLoaderDiv>
          )
        : (
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={2}>
              <Grid item md={4} xs={12}>
                <CustomTypography variant='h6' value={t('players')} />
                {Object.keys(players).map((key) => (
                  <StyledCard key={key}>
                    <CustomTypography variant='subtitle1' value={t(key)} />
                    <CustomTypography
                      variant='subtitle1'
                      value={players[key]?.toFixed(2) || 0}
                      style={{ color: 'green' }}
                    />
                  </StyledCard>
                ))}
              </Grid>
              {/* <Grid item md={8} xs={12}> */}
              {/*  <Grid container spacing={2}>
                   <Grid item md={6} xs={12}>
                    <DateRangePickerInput
                      startText={t('startDate')}
                      endText={t('endDate')}
                      value={value}
                      onChange={onDatePicked}
                      type='dateFilter'
                    />
                  </Grid> */}
              {/* <Grid item md={6} xs={12}>
                    <FilterSection
                      onSearchHandler={() => {}}
                      onResetFilterHandler={() => {}}
                    />
                  </Grid>
                </Grid> */}
              {/* <Grid container spacing={2}> */}
              <Grid item md={4} xs={12}>
                <CustomTypography
                  variant='h6'
                  value={t('financialCondition')}
                />
                {Object.keys(financialReport).map((key) => (
                  <StyledCard key={key}>
                    <CustomTypography variant='subtitle1' value={t(key)} />
                    <CustomTypography
                      variant='subtitle1'
                      value={financialReport[key]?.toFixed(2) || 0}
                      style={{
                        color: ['totalWithdraw', 'totalReward'].includes(key)
                          ? 'red'
                          : 'green'
                      }}
                    />
                  </StyledCard>
                ))}
              </Grid>
              <Grid item md={4} xs={12}>
                <CustomTypography
                  variant='h6'
                  value={t('PAndLCommissionBetting')}
                />
                {Object.keys(pAndLreport).map((key) => (
                  <StyledCard key={key}>
                    <CustomTypography variant='subtitle1' value={t(key)} />
                    <CustomTypography
                      variant='subtitle1'
                      value={pAndLreport[key]?.toFixed(2) || 0}
                      style={{
                        color: [
                          'subagentCommission',
                          'teamCommission'
                        ].includes(key)
                          ? 'red'
                          : 'green'
                      }}
                    />
                  </StyledCard>
                ))}
              </Grid>
              {/* </Grid> */}
            </Grid>
            {/* </Grid> */}
            {/* <Box style={{ display: 'flex', marginTop: '50px' }}>
              <DateRangePickerInput
                startText={t('startDate')}
                endText={t('endDate')}
                value={value}
                onChange={onDatePicked}
                type='dateFilter'
              />
            </Box>
            <div style={{ margin: '10px 15px' }}>
              <CustomTable
                loading={false}
                rows={oddData}
                header={oddColumns}
                type='static'
              />
            </div> */}
          </Box>
          )}
    </>
  )
}

export default Dashboard

const StyledLoaderDiv = styled('div')({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: 1
})

const StyledCard = styled(Card)({
  // width: '400px',
  marginBottom: '10px',
  border: '1px solid grey',
  display: 'flex',
  justifyContent: 'space-between',
  padding: '10px'
})
