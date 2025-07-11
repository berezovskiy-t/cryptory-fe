import { Skeleton } from '@/components/ui/skeleton'

export function CoinPageSkeleton() {
  return (
    <div className="p-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-[250px]" />
            <Skeleton className="h-6 w-[100px]" />
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Skeleton className="h-4 w-[50px]" />
          <Skeleton className="h-8 w-[120px]" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="self-end">
          <Skeleton className="h-10 w-[210px]" />
        </div>
        <Skeleton className="h-[400px] w-full" />
      </div>
    </div>
  )
}
