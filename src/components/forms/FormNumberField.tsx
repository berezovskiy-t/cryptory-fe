import type {
  Control,
  FieldPath,
  FieldValues,
  UseFormSetValue,
  UseFormTrigger,
} from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface FormNumberFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>
  name: TName
  label: string
  placeholder?: string
  description?: string
  prefix?: string
  disabled?: boolean
  className?: string
  inputClassName?: string
  setValue: UseFormSetValue<TFieldValues>
  trigger: UseFormTrigger<TFieldValues>
}

export function FormNumberField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  placeholder = '0.00',
  description,
  prefix,
  disabled = false,
  className,
  inputClassName,
  setValue,
  trigger,
}: FormNumberFieldProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <div className="relative">
              {prefix && (
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                  {prefix}
                </span>
              )}
              <Input
                type="text"
                inputMode="decimal"
                placeholder={placeholder}
                disabled={disabled}
                className={cn(prefix && 'pl-7', inputClassName)}
                {...field}
                onBlur={(e) => {
                  field.onBlur()
                  const numericValue = parseFloat(e.currentTarget.value)
                  if (!Number.isNaN(numericValue)) {
                    setValue(field.name, numericValue as any, {
                      shouldValidate: true,
                    })
                  } else {
                    trigger(field.name)
                  }
                }}
              />
            </div>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
