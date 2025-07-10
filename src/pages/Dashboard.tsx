import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Terminal } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import type { AppDispatch, RootState } from '@/store/store'
import { fetchCoins } from '@/store/coinSlice'
import { DashboardSkeleton } from '@/components/skeletons/DashboardSkeleton'
import type { ICoin } from '@/models/ICoin'
import { PriceCell } from '@/components/table/PriceCell'
import { ChartCell } from '@/components/table/ChartCell'

export function Dashboard() {
  const navigate = useNavigate()
  const dispatch: AppDispatch = useDispatch()
  const { coins, isLoading, error } = useSelector(
    (state: RootState) => state.coins,
  )
  const { prices } = useSelector((state: RootState) => state.prices)

  useEffect(() => {
    dispatch(fetchCoins())
  }, [dispatch])

  if (isLoading) {
    return <DashboardSkeleton />
  }

  if (error) {
    return (
      <div className="p-4">
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    )
  }

  const getPrice = (coin: ICoin) => {
    const symbol = `${coin.symbol.toUpperCase()}USDT`
    return prices[symbol]
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Cryptocurrency Prices</h1>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px] text-center">Rank</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Chart (30d)</TableHead>
              <TableHead className="text-right">Max Supply</TableHead>
              <TableHead className="text-center">Explorer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coins.map((coin) => (
              <TableRow
                key={coin.id}
                className="cursor-pointer"
                onClick={() => navigate(`/coin/${coin.apiId}`)}
              >
                <TableCell className="font-medium text-center">
                  {coin.rank}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {coin.imageUrl && (
                      <img
                        src={coin.imageUrl}
                        alt={coin.name}
                        className="h-6 w-6"
                      />
                    )}
                    <div>
                      <div className="font-medium">{coin.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {coin.symbol}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <PriceCell price={getPrice(coin)} />
                <TableCell className="flex justify-end">
                  <ChartCell apiId={coin.apiId} />
                </TableCell>
                <TableCell className="text-right">
                  {coin.maxSupply ? coin.maxSupply.toLocaleString() : 'N/A'}
                </TableCell>
                <TableCell className="text-center">
                  {coin.explorerUrl ? (
                    <a
                      href={coin.explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      View
                    </a>
                  ) : (
                    'N/A'
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
