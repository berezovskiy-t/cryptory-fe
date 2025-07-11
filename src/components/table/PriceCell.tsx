import { PriceDisplay } from '../PriceDisplay'

interface PriceCellProps {
  price: string | undefined
}

export function PriceCell({ price }: PriceCellProps) {
  return (
    <td className="text-right">
      <PriceDisplay price={price} />
    </td>
  )
}
