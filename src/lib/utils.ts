import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import {
  CHART_DOWN_COLOR,
  CHART_NEUTRAL_COLOR,
  CHART_UP_COLOR,
} from '@/constants/colors'
import { HistoryInterval } from '@/models/HistoryInterval'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculatePaddedDomain(
  data: number[],
  paddingPercent = 0.05,
): [number, number] {
  if (data.length < 2) {
    return [0, 0]
  }
  const min = Math.min(...data)
  const max = Math.max(...data)
  const padding = (max - min) * paddingPercent

  return [min - padding, max + padding]
}

export function getChartColor(chartData: { price: number }[]): string {
  if (chartData.length < 2) {
    return CHART_NEUTRAL_COLOR
  }
  const firstPrice = chartData[0].price
  const lastPrice = chartData[chartData.length - 1].price

  return lastPrice >= firstPrice ? CHART_UP_COLOR : CHART_DOWN_COLOR
}

export function formatYAxisTick(value: number): string {
  if (value === 0) {
    return '$0'
  }

  switch (true) {
    case value < 0.0001:
      return `$${value.toExponential(2)}`
    case value < 0.01:
      return `$${value.toFixed(5)}`
    case value < 1:
      return `$${value.toFixed(3)}`
    case value >= 1000:
      return `$${Math.round(value).toLocaleString()}`
    default:
      return `$${value.toFixed(2)}`
  }
}

export function formatChartTime(
  time: number,
  interval: HistoryInterval,
): string {
  const date = new Date(time)
  // Show time for any interval shorter than a day
  if (interval !== HistoryInterval.ONE_DAY) {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    })
  }
  // Show date for daily intervals
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}
