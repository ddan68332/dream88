'use client';

/**
 * Withdraw Page
 *
 * User can request withdrawals and view withdrawal history
 */

import { useState } from 'react';
import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Wallet,
  ArrowLeft,
  AlertCircle,
  History,
  Smartphone,
  Building2,
  Bitcoin,
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, formatDate, mockTransactions, mockCurrentUser } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

const withdrawalMethods = [
  {
    id: 'upi',
    name: 'UPI',
    icon: Smartphone,
    minAmount: 100,
    processingTime: '1-2 hours',
    description: 'Withdraw to UPI ID',
    fields: ['upiId'],
  },
  {
    id: 'bank',
    name: 'Bank Account',
    icon: Building2,
    minAmount: 500,
    processingTime: '2-4 hours',
    description: 'Direct bank transfer',
    fields: ['accountNumber', 'ifscCode', 'accountName'],
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    icon: Bitcoin,
    minAmount: 1000,
    processingTime: '30 mins - 1 hour',
    description: 'Withdraw to crypto wallet',
    fields: ['walletAddress'],
  },
];

export default function WithdrawPage() {
  const [method, setMethod] = useState('upi');
  const [amount, setAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [accountName, setAccountName] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const { toast } = useToast();

  const selectedMethod = withdrawalMethods.find((m) => m.id === method);
  const availableBalance = mockCurrentUser.balance;

  const withdrawalHistory = mockTransactions
    .filter((t) => t.type === 'withdrawal')
    .slice(0, 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount) {
      toast({
        title: 'Missing Amount',
        description: 'Please enter withdrawal amount.',
        variant: 'destructive',
      });
      return;
    }

    const amountNum = parseFloat(amount);

    if (!selectedMethod) return;

    if (amountNum < selectedMethod.minAmount) {
      toast({
        title: 'Amount Too Low',
        description: `Minimum withdrawal is ${formatCurrency(selectedMethod.minAmount)}`,
        variant: 'destructive',
      });
      return;
    }

    if (amountNum > availableBalance) {
      toast({
        title: 'Insufficient Balance',
        description: `You only have ${formatCurrency(availableBalance)} available.`,
        variant: 'destructive',
      });
      return;
    }

    // Validate required fields
    if (method === 'upi' && !upiId) {
      toast({
        title: 'Missing UPI ID',
        description: 'Please enter your UPI ID.',
        variant: 'destructive',
      });
      return;
    }

    if (method === 'bank' && (!accountNumber || !ifscCode || !accountName)) {
      toast({
        title: 'Missing Bank Details',
        description: 'Please fill in all bank account details.',
        variant: 'destructive',
      });
      return;
    }

    if (method === 'crypto' && !walletAddress) {
      toast({
        title: 'Missing Wallet Address',
        description: 'Please enter your crypto wallet address.',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Withdrawal Request Submitted',
      description: `Your withdrawal of ${formatCurrency(amountNum)} is being processed. Processing time: ${selectedMethod.processingTime}`,
    });

    // Reset form
    setAmount('');
    setUpiId('');
    setAccountNumber('');
    setIfscCode('');
    setAccountName('');
    setWalletAddress('');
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
            <h1 className="text-3xl font-bold">Withdraw Funds</h1>
            <p className="text-muted-foreground">Request a withdrawal from your wallet</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Withdrawal Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Withdrawal Request</CardTitle>
                <CardDescription>
                  Available Balance: <span className="font-bold text-primary">{formatCurrency(availableBalance)}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Withdrawal Method */}
                  <div className="space-y-2">
                    <Label>Withdrawal Method</Label>
                    <RadioGroup value={method} onValueChange={setMethod}>
                      {withdrawalMethods.map((m) => {
                        const Icon = m.icon;
                        return (
                          <div
                            key={m.id}
                            className="glass-card flex items-center space-x-3 rounded-lg border-2 border-border/50 p-4 transition-all has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                          >
                            <RadioGroupItem value={m.id} id={m.id} />
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <label htmlFor={m.id} className="flex-1 cursor-pointer">
                              <div className="font-semibold">{m.name}</div>
                              <div className="text-xs text-muted-foreground">{m.description}</div>
                              <div className="mt-1 text-xs text-muted-foreground">
                                Min: {formatCurrency(m.minAmount)} · Time: {m.processingTime}
                              </div>
                            </label>
                          </div>
                        );
                      })}
                    </RadioGroup>
                  </div>

                  {/* Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="amount">Withdrawal Amount (₹)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min={selectedMethod?.minAmount}
                      max={availableBalance}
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
                        disabled={value > availableBalance}
                      >
                        {formatCurrency(value)}
                      </Button>
                    ))}
                  </div>

                  {/* Method-specific fields */}
                  {method === 'upi' && (
                    <div className="space-y-2">
                      <Label htmlFor="upiId">UPI ID</Label>
                      <Input
                        id="upiId"
                        type="text"
                        placeholder="yourname@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        required
                      />
                    </div>
                  )}

                  {method === 'bank' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="accountName">Account Holder Name</Label>
                        <Input
                          id="accountName"
                          type="text"
                          placeholder="Full name as per bank"
                          value={accountName}
                          onChange={(e) => setAccountName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="accountNumber">Account Number</Label>
                        <Input
                          id="accountNumber"
                          type="text"
                          placeholder="Enter account number"
                          value={accountNumber}
                          onChange={(e) => setAccountNumber(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ifscCode">IFSC Code</Label>
                        <Input
                          id="ifscCode"
                          type="text"
                          placeholder="Enter IFSC code"
                          value={ifscCode}
                          onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {method === 'crypto' && (
                    <div className="space-y-2">
                      <Label htmlFor="walletAddress">Wallet Address</Label>
                      <Input
                        id="walletAddress"
                        type="text"
                        placeholder="Enter crypto wallet address"
                        value={walletAddress}
                        onChange={(e) => setWalletAddress(e.target.value)}
                        required
                      />
                    </div>
                  )}

                  {/* Warning */}
                  <div className="flex gap-3 rounded-lg border border-primary/30 bg-primary/5 p-4">
                    <AlertCircle className="h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm">
                      <p className="font-semibold">Important Notes:</p>
                      <ul className="mt-1 list-inside list-disc space-y-1 text-muted-foreground">
                        <li>Withdrawals are processed within {selectedMethod?.processingTime}</li>
                        <li>Ensure your payment details are correct</li>
                        <li>Minimum withdrawal: {formatCurrency(selectedMethod?.minAmount || 0)}</li>
                      </ul>
                    </div>
                  </div>

                  <Button type="submit" className="w-full gold-gradient text-lg font-semibold h-12">
                    Submit Withdrawal Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Withdrawal History */}
          <div>
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" />
                  <CardTitle>Recent Withdrawals</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {withdrawalHistory.map((withdrawal) => (
                    <div
                      key={withdrawal.id}
                      className="flex items-center justify-between rounded-lg border border-border/50 p-3"
                    >
                      <div>
                        <div className="font-semibold">{formatCurrency(Math.abs(withdrawal.amount))}</div>
                        <div className="text-xs text-muted-foreground">{formatDate(withdrawal.timestamp)}</div>
                      </div>
                      <Badge
                        variant={
                          withdrawal.status === 'completed'
                            ? 'default'
                            : withdrawal.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                        className={
                          withdrawal.status === 'completed'
                            ? 'bg-green-500/20 text-green-500'
                            : withdrawal.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-500'
                            : ''
                        }
                      >
                        {withdrawal.status}
                      </Badge>
                    </div>
                  ))}
                  {withdrawalHistory.length === 0 && (
                    <div className="py-8 text-center text-muted-foreground">
                      <Wallet className="mx-auto mb-2 h-12 w-12 opacity-50" />
                      <p className="text-sm">No withdrawals yet</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
