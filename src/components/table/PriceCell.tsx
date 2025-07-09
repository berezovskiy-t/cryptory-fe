import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ArrowBigDown, ArrowBigUp } from 'lucide-react'

interface PriceCellProps {
  price: string | undefined
}

const UP_COLOR = '#22c55e'
const DOWN_COLOR = '#ef4444'
const NEUTRAL_COLOR = '#a1a1aa'

export function PriceCell({ price }: PriceCellProps) {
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

  const arrowUpColor = direction === 'up' ? UP_COLOR : NEUTRAL_COLOR
  const arrowDownColor = direction === 'down' ? DOWN_COLOR : NEUTRAL_COLOR

  return (
    <td className="text-right">
      <div className="flex items-center justify-end gap-2">
        <div className="flex flex-col">
          <motion.div
            animate={{ color: arrowUpColor }}
            transition={{ duration: 1 }}
          >
            <ArrowBigUp size={16} strokeWidth={0} className="fill-current" />
          </motion.div>
          <motion.div
            animate={{ color: arrowDownColor }}
            transition={{ duration: 1 }}
          >
            <ArrowBigDown size={16} strokeWidth={0} className="fill-current" />
          </motion.div>
        </div>
        <span>{price ? `$${Number(price).toLocaleString()}` : 'N/A'}</span>
      </div>
    </td>
  )
}
