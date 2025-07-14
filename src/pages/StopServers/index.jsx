
import { Card, IconButton } from '@mui/material'
import PageHeader from 'components/molecules/PageHeader/index'

import { useStopServersController } from './controller/useStopServersController'
import { OffButton, OnButton } from 'icons/index'

const StopServers = () => {
  const {
    isUserServerActive,
    handleStopServer
  } = useStopServersController()

  return (
    <>
      <PageHeader titleText='Stop Servers' />

      <Card elevation={0}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}>
          <IconButton onClick={() => handleStopServer()}>
            {isUserServerActive ? <OnButton /> : <OffButton />}
          </IconButton>
        </div>
      </Card>

    </>
  )
}

export default StopServers
