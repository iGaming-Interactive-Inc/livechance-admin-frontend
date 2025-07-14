import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { stopServer, isServerActive } from 'redux-thunk/thunk/admin'

export const useStopServersController = () => {
  const { isUserServerActive } = useSelector(state => state.admins)
  // const [isServerOn, setIsServerOn] = useState(isUserServerActive)
  const dispatch = useDispatch()

  const handleStopServer = () => {
    // setIsServerOn(!isServerOn)
    dispatch(stopServer(
      {
        data: {
          isShutdown: isUserServerActive,
          reason: 'test'
        }
      }))

    setTimeout(() => dispatch(isServerActive()), 500)
  }

  useEffect(() => {
    dispatch(isServerActive())
  }, [])

  return {
    isUserServerActive,
    handleStopServer
  }
}
