import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { z } from 'zod'

import { FormNumberField } from './FormNumberField'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import type { ICoin } from '@/models/ICoin'
import { TransactionType } from '@/models/ITransaction'
import { addNewTransaction } from '@/store/transactionSlice'
import type { AppDispatch } from '@/store/store'
import { cn } from '@/lib/utils'
import { useTransactionTotal } from '@/hooks/use-transaction-total'

const formSchema = z.object({
  quantity: z.coerce.number().positive('Quantity must be positive'),
  pricePerCoin: z.coerce.number().positive('Price must be positive'),
  total: z.coerce.number().optional(),
  transactionDate: z.date(),
})

interface TransactionFormProps {
  coin: ICoin
  transactionType: TransactionType
  onSuccess: () => void
}

export function TransactionForm({
  coin,
  transactionType,
  onSuccess,
}: TransactionFormProps) {
  const dispatch: AppDispatch = useDispatch()
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      quantity: 0,
      pricePerCoin: 0,
      total: 0,
      transactionDate: new Date(),
    },
  })

  const { watch, setValue, trigger, reset } = form
  const quantity = watch('quantity')
  const pricePerCoin = watch('pricePerCoin')

  const isSubmittable = quantity > 0 && pricePerCoin > 0

  useTransactionTotal({
    quantity,
    pricePerCoin,
    setValue,
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setFormError(null)
    const resultAction = await dispatch(
      addNewTransaction({
        coinId: coin.id,
        transactionType,
        quantity: values.quantity,
        pricePerCoin: values.pricePerCoin,
        transactionDate: values.transactionDate.toISOString(),
      }),
    )

    if (addNewTransaction.fulfilled.match(resultAction)) {
      onSuccess()
    } else {
      setFormError(
        (resultAction.payload as string) ||
          'An unknown error occurred while adding the transaction.',
      )
      reset({ ...values, quantity: 0, pricePerCoin: 0 })
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-8"
      >
        {formError && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}
        <div className="space-y-8">
          <FormNumberField
            control={form.control}
            name="quantity"
            label="Quantity"
            placeholder="0.00"
            description={`How many ${coin.symbol.toUpperCase()} did you ${transactionType.toLowerCase()}?`}
            setValue={setValue}
            trigger={trigger}
          />

          <FormNumberField
            control={form.control}
            name="pricePerCoin"
            label="Price per Coin"
            placeholder="50,000.00"
            prefix="$"
            description={`What was the price of one ${coin.symbol.toUpperCase()} at the time of transaction?`}
            setValue={setValue}
            trigger={trigger}
          />

          <FormNumberField
            control={form.control}
            name="total"
            label="Total"
            placeholder="0.00"
            prefix="$"
            description="This is the calculated total amount of the transaction."
            disabled
            inputClassName="bg-muted"
            setValue={setValue}
            trigger={trigger}
          />

          <FormField
            control={form.control}
            name="transactionDate"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start">
                <FormLabel>Transaction Date</FormLabel>
                <Popover
                  modal
                  open={isCalendarOpen}
                  onOpenChange={setIsCalendarOpen}
                >
                  <PopoverTrigger>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !field.value && 'text-muted-foreground',
                        )}
                      >
                        <CalendarIcon className="mr-2 size-4" />
                        {field.value ? (
                          format(field.value, 'PPP')
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date)
                        setIsCalendarOpen(false)
                      }}
                      disabled={(date) => date > new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  When did this transaction take place?
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" disabled={!isSubmittable}>
          Add{' '}
          {transactionType.charAt(0) + transactionType.slice(1).toLowerCase()}{' '}
          Transaction
        </Button>
      </form>
    </Form>
  )
}
