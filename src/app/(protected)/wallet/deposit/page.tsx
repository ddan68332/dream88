'use client';

/**
 * Deposit Page
 *
 * User can view deposit methods and initiate deposit requests
 */

import { useState } from 'react';
import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Wallet,
  CreditCard,
  Smartphone,
  Building2,
  Bitcoin,
  ArrowLeft,
  Check,
  Clock,
  History,
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, formatDate, mockTransactions } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

const paymentMethods = [
  {
    id: 'upi',
    name: 'UPI',
    icon: Smartphone,
    minAmount: 100,
    maxAmount: 100000,
    processingTime: 'Instant',
    description: 'Google Pay, PhonePe, Paytm',
    popular: true,
  },
  {
    id: 'paytm',
    name: 'Paytm Wallet',
    icon: Wallet,
    minAmount: 100,
    maxAmount: 50000,
    processingTime: 'Instant',
    description: 'Direct Paytm wallet transfer',
  },
  {
    id: 'bank',
    name: 'Bank Transfer',
    icon: Building2,
    minAmount: 500,
    maxAmount: 500000,
    processingTime: '10-30 mins',
    description: 'IMPS, NEFT, RTGS',
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    icon: Bitcoin,
    minAmount: 1000,
    maxAmount: 1000000,
    processingTime: '15-30 mins',
    description: 'BTC, ETH, USDT',
  },
];

export default function DepositPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const { toast } = useToast();

  const selectedPaymentMethod = paymentMethods.find((m) => m.id === selectedMethod);

  const depositHistory = mockTransactions
    .filter((t) => t.type === 'deposit')
    .slice(0, 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedMethod || !amount) {
      toast({
        title: 'Missing Information',
        description: 'Please select a payment method and enter an amount.',
        variant: 'destructive',
      });
      return;
    }

    const amountNum = parseFloat(amount);
    if (selectedPaymentMethod && amountNum < selectedPaymentMethod.minAmount) {
      toast({
        title: 'Amount Too Low',
        description: `Minimum deposit for ${selectedPaymentMethod.name} is ${formatCurrency(selectedPaymentMethod.minAmount)}`,
        variant: 'destructive',
      });
      return;
    }

    if (selectedPaymentMethod && amountNum > selectedPaymentMethod.maxAmount) {
      toast({
        title: 'Amount Too High',
        description: `Maximum deposit for ${selectedPaymentMethod.name} is ${formatCurrency(selectedPaymentMethod.maxAmount)}`,
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Deposit Request Submitted',
      description: `Your deposit of ${formatCurrency(amountNum)} via ${selectedPaymentMethod?.name} is being processed.`,
    });

    // Reset form
    setAmount('');
    setSelectedMethod(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader showBalance />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Deposit Funds</h1>
            <p className="text-muted-foreground">Add money to your wallet</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Deposit Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Methods */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Select Payment Method</CardTitle>
                <CardDescription>Choose your preferred deposit method</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = selectedMethod === method.id;

                    return (
                      <div
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`glass-card group relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:scale-[1.02] ${
                          isSelected
                            ? 'border-primary bg-primary/5'
                            : 'border-border/50 hover:border-primary/50'
                        }`}
                      >
                        {method.popular && (
                          <Badge className="absolute -top-2 -right-2 gold-gradient">Popular</Badge>
                        )}
                        {isSelected && (
                          <div className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                            <Check className="h-4 w-4 text-black" />
                          </div>
                        )}
                        <div className="flex items-start gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{method.name}</h3>
                            <p className="text-xs text-muted-foreground">{method.description}</p>
                            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {method.processingTime}
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <span>Min: {formatCurrency(method.minAmount)}</span>
                          <span>Max: {formatCurrency(method.maxAmount)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Amount Form */}
            {selectedMethod && (
              <Card className="glass-card border-primary/50">
                <CardHeader>
                  <CardTitle>Enter Amount</CardTitle>
                  <CardDescription>
                    {selectedPaymentMethod && (
                      <>
                        Min: {formatCurrency(selectedPaymentMethod.minAmount)} · Max:{' '}
                        {formatCurrency(selectedPaymentMethod.maxAmount)}
                      </>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="amount">Deposit Amount (₹)</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min={selectedPaymentMethod?.minAmount}
                        max={selectedPaymentMethod?.maxAmount}
                        step="10"
                        required
                        className="text-lg"
                      />
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="grid grid-cols-4 gap-2">
                      {[500, 1000, 5000, 10000].map((value) => (
                        <Button
                          key={value}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setAmount(value.toString())}
                        >
                          {formatCurrency(value)}
                        </Button>
                      ))}
                    </div>

                    <Button type="submit" className="w-full gold-gradient text-lg font-semibold h-12">
                      Proceed to Pay {amount && formatCurrency(parseFloat(amount))}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Recent Deposits */}
          <div>
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" />
                  <CardTitle>Recent Deposits</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {depositHistory.map((deposit) => (
                    <div
                      key={deposit.id}
                      className="flex items-center justify-between rounded-lg border border-border/50 p-3"
                    >
                      <div>
                        <div className="font-semibold">{formatCurrency(deposit.amount)}</div>
                        <div className="text-xs text-muted-foreground">{formatDate(deposit.timestamp)}</div>
                      </div>
                      <Badge
                        variant={deposit.status === 'completed' ? 'default' : 'secondary'}
                        className={deposit.status === 'completed' ? 'bg-green-500/20 text-green-500' : ''}
                      >
                        {deposit.status}
                      </Badge>
                    </div>
                  ))}
                  {depositHistory.length === 0 && (
                    <div className="py-8 text-center text-muted-foreground">
                      <Wallet className="mx-auto mb-2 h-12 w-12 opacity-50" />
                      <p className="text-sm">No deposits yet</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="glass-card mt-6 border-primary/30 bg-primary/5">
              <CardContent className="pt-6">
                <h3 className="mb-2 font-semibold">Quick Tips</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    UPI deposits are instant
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    No deposit fees applied
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    Minimum deposit: ₹100
                  </li>
                  <li className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    24/7 support available
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
