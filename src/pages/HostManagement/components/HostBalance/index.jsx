import { Card } from '@mui/material'
import PageHeader from 'components/molecules/PageHeader/index'
import DateRangePickerInput from 'components/ui-kit/DateRangePickerInput/index'
import { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import FilterSection from 'components/molecules/FilterSection/index'
import CustomTextField from 'components/ui-kit/TextField/index'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top'
    },
    title: {
      display: true,
      text: 'Player Balance'
    }
  }
}

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const data = {
  labels,
  datasets: [
    {
      label: 'Dataset',
      data: [],
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.5)'
    }
  ]
}

const PlayerBalance = () => {
  const [value, setValue] = useState([null, null])
  const onDatePicked = (newValue) => {
    setValue(newValue)
  }
  return (
    <>
      <PageHeader titleText='Players Balance' subHeader='Players' />

      <DateRangePickerInput startText='Start' endText='End' value={value} onChange={onDatePicked} type='dateFilter' />
      <FilterSection
        onSearchHandler={() => { }}
        onResetFilterHandler={() => { }}
        AllfilterFields={
          <>
            <CustomTextField
              value=''
              onChange={(e) => { }}
              label='Player ID'
              labeltype='filter'
              size='small'
            />
          </>
      }
      />
      <Card sx={{ padding: '20px' }}>
        <Line options={options} data={data} height={100} />
      </Card>
    </>
  )
}

export default PlayerBalance
