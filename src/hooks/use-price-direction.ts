import { useEffect, useRef, useState } from 'react'

export function usePriceDirection(price: string | undefined) {
  const [direction, setDirection] = useState<'up' | 'down' | 'neutral'>(
    'neutral',
  )
  const prevPriceRef = useRef<string | undefined>()

  useEffect(() => {
    if (prevPriceRef.current && price) {
      if (Number(price) > Number(prevPriceRef.current)) {
        setDirection('up')
      } else if (Number(price) < Number(prevPriceRef.current)) {
        setDirection('down')
      }
    }
    prevPriceRef.current = price
  }, [price])

  return direction
}
