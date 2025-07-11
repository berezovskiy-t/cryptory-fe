import { HistoryInterval } from '@/models/HistoryInterval'

export const CHART_INTERVAL_OPTIONS = [
  {
    value: '1D',
    label: '1D',
    interval: HistoryInterval.FIFTEEN_MINUTES,
    limit: 96,
  },
  { value: '3D', label: '3D', interval: HistoryInterval.ONE_HOUR, limit: 72 },
  { value: '7D', label: '7D', interval: HistoryInterval.TWO_HOURS, limit: 84 },
  {
    value: '1M',
    label: '1M',
    interval: HistoryInterval.SIX_HOURS,
    limit: 120,
  },
  { value: '1Y', label: '1Y', interval: HistoryInterval.ONE_DAY, limit: 365 },
]
