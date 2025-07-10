import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Line, LineChart, XAxis, YAxis } from 'recharts'

import { ChartContainer } from '@/components/ui/chart'
import type { AppDispatch, RootState } from '@/store/store'
import { fetchHistoryForCoin } from '@/store/historySlice'
import { HistoryInterval } from '@/models/HistoryInterval'

interface ChartCellProps {
  apiId: string
}

export function ChartCell({ apiId }: ChartCellProps) {
  const dispatch: AppDispatch = useDispatch()
  const historyData = useSelector(
    (state: RootState) => state.history.histories[apiId],
  )
  const { data, isLoading } = historyData || { data: [], isLoading: false }

  useEffect(() => {
    if (!historyData) {
      dispatch(
        fetchHistoryForCoin({
          apiId,
          interval: HistoryInterval.ONE_HOUR,
          limit: 148,
        }),
      )
    }
  }, [apiId, dispatch, historyData])

  const chartData = useMemo(() => {
    if (!data) return []
    return data.map(([time, price]) => ({
      time: new Date(time),
      price,
    }))
  }, [data])

  const chartColor = useMemo(() => {
    if (chartData.length < 2) return 'grey'
    const firstPrice = chartData[0].price
    const lastPrice = chartData[chartData.length - 1].price

    return lastPrice >= firstPrice ? 'green' : 'red'
  }, [chartData])

  if (isLoading) {
    return (
      <div className="h-[40px] w-[120px] animate-pulse rounded-md bg-muted/50" />
    )
  }

  if (chartData.length < 2) {
    return (
      <div className="flex h-[40px] w-[120px] items-center justify-center text-xs text-muted-foreground">
        Not enough data
      </div>
    )
  }

  return (
    <div className=" h-[40px] w-[120px]">
      <ChartContainer
        config={{
          price: {
            label: 'Price',
            color: chartColor,
          },
        }}
        className="h-full w-full p-0"
      >
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
        >
          <XAxis dataKey="time" hide />
          <YAxis domain={['dataMin', 'dataMax']} hide />
          <Line
            dataKey="price"
            type="monotone"
            stroke={chartColor}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ChartContainer>
    </div>
  )
}
