import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { ICoin } from '@/models/ICoin'
import { TransactionType } from '@/models/ITransaction'
import { fetchCoins } from '@/store/coinSlice'
import type { AppDispatch, RootState } from '@/store/store'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { TransactionForm } from '@/components/forms/TransactionForm'

export function TransactionsPage() {
  const dispatch: AppDispatch = useDispatch()
  const { coins, isLoading } = useSelector((state: RootState) => state.coins)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCoin, setSelectedCoin] = useState<ICoin | null>(null)
  const [transactionType, setTransactionType] = useState<TransactionType>(
    TransactionType.BUY,
  )

  useEffect(() => {
    if (coins.length === 0 && !isLoading) {
      dispatch(fetchCoins())
    }
  }, [dispatch, coins, isLoading])

  const handleOpenModal = (
    coin: ICoin,
    selectedTransactionType: TransactionType,
  ) => {
    setSelectedCoin(coin)
    setTransactionType(selectedTransactionType)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedCoin(null)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>
            Here you can add your buy and sell transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={2} className="text-center">
                    Loading...
                  </TableCell>
                </TableRow>
              )}
              {!isLoading &&
                coins.map((coin) => (
                  <TableRow key={coin.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <img
                          src={coin.imageUrl ?? ''}
                          alt={coin.name}
                          className="h-6 w-6"
                        />
                        <div className="font-medium">{coin.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {coin.symbol.toUpperCase()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleOpenModal(coin, TransactionType.BUY)
                          }
                        >
                          Buy
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleOpenModal(coin, TransactionType.SELL)
                          }
                        >
                          Sell
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedCoin && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent
            onPointerDownOutside={(e) => {
              if (
                e.target instanceof HTMLElement &&
                e.target.closest('[data-slot="popover-content"]')
              ) {
                e.preventDefault()
              }
            }}
          >
            <DialogHeader>
              <DialogTitle>
                {transactionType === TransactionType.BUY ? 'Buy' : 'Sell'}{' '}
                {selectedCoin.name}
              </DialogTitle>
              <DialogDescription>
                Log a new {transactionType.toLowerCase()} transaction for{' '}
                {selectedCoin.name} ({selectedCoin.symbol.toUpperCase()}).
              </DialogDescription>
            </DialogHeader>
            <TransactionForm
              coin={selectedCoin}
              transactionType={transactionType}
              onSuccess={handleCloseModal}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
