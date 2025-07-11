import { useMemo, useState } from 'react'

import { ChartDisplay } from './ChartDisplay'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useCoinHistory } from '@/hooks/use-coin-history'
import {
  calculatePaddedDomain,
  formatChartTime,
  getChartColor,
} from '@/lib/utils'
import { CHART_INTERVAL_OPTIONS } from '@/constants/charts'

interface CoinChartProps {
  apiId: string
}

export function CoinChart({ apiId }: CoinChartProps) {
  const [selectedInterval, setSelectedInterval] = useState(
    CHART_INTERVAL_OPTIONS[3],
  ) // Default to 1M

  const { data, isLoading } = useCoinHistory({
    apiId,
    interval: selectedInterval.interval,
    limit: selectedInterval.limit,
  })

  const chartData = useMemo(() => {
    if (!data) return []
    return data.map(([time, price]) => ({
      time,
      price,
    }))
  }, [data])

  const chartColor = useMemo(() => getChartColor(chartData), [chartData])
  const yAxisDomain = useMemo(
    () => calculatePaddedDomain(chartData.map((d) => d.price)),
    [chartData],
  )

  const handleIntervalChange = (value: string) => {
    if (!value) return
    const newInterval = CHART_INTERVAL_OPTIONS.find((i) => i.value === value)
    if (newInterval) {
      setSelectedInterval(newInterval)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup
        type="single"
        defaultValue={selectedInterval.value}
        onValueChange={handleIntervalChange}
        className="self-end"
      >
        {CHART_INTERVAL_OPTIONS.map((opt) => (
          <ToggleGroupItem key={opt.value} value={opt.value}>
            {opt.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="h-[400px] w-full">
        <ChartDisplay
          isLoading={isLoading}
          chartData={chartData}
          yAxisDomain={yAxisDomain}
          chartColor={chartColor}
          timeFormatter={(time) =>
            formatChartTime(time, selectedInterval.interval)
          }
        />
      </div>
    </div>
  )
}
