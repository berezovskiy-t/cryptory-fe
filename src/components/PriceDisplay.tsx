import { motion } from 'framer-motion'
import { ArrowBigDown, ArrowBigUp } from 'lucide-react'

import {
  CHART_DOWN_COLOR,
  CHART_NEUTRAL_COLOR,
  CHART_UP_COLOR,
} from '@/constants/colors'
import { usePriceDirection } from '@/hooks/use-price-direction'

interface PriceDisplayProps {
  price: string | undefined
}

export function PriceDisplay({ price }: PriceDisplayProps) {
  const direction = usePriceDirection(price)

  const arrowUpColor = direction === 'up' ? CHART_UP_COLOR : CHART_NEUTRAL_COLOR
  const arrowDownColor =
    direction === 'down' ? CHART_DOWN_COLOR : CHART_NEUTRAL_COLOR

  return (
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
  )
}
