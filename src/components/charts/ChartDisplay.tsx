import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { formatYAxisTick } from '@/lib/utils'

interface ChartDisplayProps {
  isLoading: boolean
  chartData: { time: number; price: number }[]
  yAxisDomain: [number, number] | [string, string]
  chartColor: string
  timeFormatter: (time: number) => string
}

export function ChartDisplay({
  isLoading,
  chartData,
  yAxisDomain,
  chartColor,
  timeFormatter,
}: ChartDisplayProps) {
  if (isLoading) {
    return (
      <div className="h-[400px] w-full animate-pulse rounded-lg bg-muted" />
    )
  }

  if (chartData.length < 2) {
    return (
      <div className="flex h-[400px] w-full items-center justify-center rounded-lg border border-dashed">
        <p className="text-sm text-muted-foreground">Not enough data</p>
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={chartData}
        margin={{
          top: 5,
          right: 10,
          left: 30,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="time"
          tickFormatter={timeFormatter}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={80}
        />
        <YAxis
          domain={yAxisDomain}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={formatYAxisTick}
        />
        <Tooltip
          cursor={false}
          labelFormatter={timeFormatter}
          contentStyle={{
            background: 'hsl(var(--background))',
            border: '1px solid hsl(var(--border))',
            borderRadius: 'var(--radius)',
          }}
          labelStyle={{
            color: 'hsl(var(--foreground))',
          }}
          formatter={(value: number) => [`$${value.toLocaleString()}`, 'Price']}
        />
        <Line
          dataKey="price"
          type="monotone"
          stroke={chartColor}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
