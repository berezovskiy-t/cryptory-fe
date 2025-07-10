import { useMemo } from 'react'
import { Line, LineChart, XAxis, YAxis } from 'recharts'

import { ChartContainer } from '@/components/ui/chart'
import { HistoryInterval } from '@/models/HistoryInterval'
import type { HistoryPoint } from '@/services/coinService'
import { useCoinHistory } from '@/hooks/use-coin-history'
import { getChartColor } from '@/lib/utils'

interface ChartCellProps {
  apiId: string
}

const interval = HistoryInterval.ONE_HOUR
const limit = 148

export function ChartCell({ apiId }: ChartCellProps) {
  const { data, isLoading } = useCoinHistory({ apiId, interval, limit })

  const chartData = useMemo(() => {
    if (!data) return []
    return data.map(([time, price]: HistoryPoint) => ({
      time: new Date(time),
      price,
    }))
  }, [data])

  const chartColor = useMemo(() => getChartColor(chartData), [chartData])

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
