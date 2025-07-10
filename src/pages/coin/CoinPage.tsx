import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

import type { RootState } from '@/store/store'
import { PriceDisplay } from '@/components/PriceDisplay'
import { CoinChart } from '@/components/charts/CoinChart'
import { CoinPageSkeleton } from '@/components/skeletons/CoinPageSkeleton'
import { useCoinData } from '@/hooks/use-coin-data'

export function CoinPage() {
  const { apiId } = useParams<{ apiId: string }>()
  const { coin, isLoading, error } = useCoinData(apiId)
  const { prices } = useSelector((state: RootState) => state.prices)

  if (isLoading) {
    return <CoinPageSkeleton />
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  if (!coin) {
    return <div>Coin not found.</div>
  }

  const getPrice = () => {
    const symbol = `${coin.symbol.toUpperCase()}USDT`
    return prices[symbol]
  }

  return (
    <div className="p-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          {coin.imageUrl && (
            <img src={coin.imageUrl} alt={coin.name} className="h-12 w-12" />
          )}
          <div>
            <h1 className="text-3xl font-bold">
              {coin.name} ({coin.symbol.toUpperCase()})
            </h1>
            <div className="text-lg text-muted-foreground">
              Rank #{coin.rank}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Price</div>
          <div className="text-3xl font-bold">
            <PriceDisplay price={getPrice()} />
          </div>
        </div>
      </div>

      <CoinChart apiId={coin.apiId} />
    </div>
  )
}
