import { useEffect } from 'react'
import type { UseFormSetValue } from 'react-hook-form'

interface UseTransactionTotalProps {
  quantity: number | string
  pricePerCoin: number | string
  setValue: UseFormSetValue<any>
}

export const useTransactionTotal = ({
  quantity,
  pricePerCoin,
  setValue,
}: UseTransactionTotalProps) => {
  useEffect(() => {
    const q = parseFloat(String(quantity)) || 0
    const p = parseFloat(String(pricePerCoin)) || 0
    const newTotal = q * p
    setValue('total', newTotal, { shouldValidate: true })
  }, [quantity, pricePerCoin, setValue])
}
