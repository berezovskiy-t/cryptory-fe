import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { io } from 'socket.io-client'

import { updatePrices } from '@/store/priceSlice'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'ws://localhost:4000'

export function useWebSocket() {
  const dispatch = useDispatch()

  useEffect(() => {
    const socket = io(SOCKET_URL)

    socket.on('connect', () => {
      // eslint-disable-next-line no-console
      console.log('Connected to WebSocket server')
    })

    socket.on('priceUpdates', (data) => {
      dispatch(updatePrices(data))
    })

    socket.on('disconnect', () => {
      // eslint-disable-next-line no-console
      console.log('Disconnected from WebSocket server')
    })

    return () => {
      socket.disconnect()
    }
  }, [dispatch])
}
