'use client';

/**
 * User Dashboard Page
 *
 * Main dashboard for logged-in users featuring:
 * - Wallet balance and quick actions
 * - Game cards grid
 * - Recent transactions
 * - Available bonuses
 * - Quick stats
 */

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Minus,
  Gift,
  History,
  Trophy,
  Zap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { NavigationHeader } from '@/components/navigation-header';
import {
  mockCurrentUser,
  mockGames,
  mockTransactions,
  mockBonuses,
  formatCurrency,
  formatDate,
  getTransactionColor,
  getGameIcon,
} from '@/lib/mock-data';

import { ProtectedRoute } from '@/components/protected-route';

function DashboardContent() {
  // Filter recent transactions (last 5)
  const recentTransactions = mockTransactions.slice(0, 5);

  // Filter available bonuses
  const availableBonuses = mockBonuses.filter((bonus) => bonus.status === 'available');

  // Calculate stats
  const totalDeposited = mockTransactions
    .filter((t) => t.type === 'deposit' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWon = mockTransactions
    .filter((t) => t.type === 'win')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBets = mockTransactions.filter((t) => t.type === 'bet').length;

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader showBalance />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {mockCurrentUser.name.split(' ')[0]}! 👋</h1>
          <p className="text-muted-foreground">Ready to play and win today?</p>
        </div>

        {/* Wallet & Quick Actions */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Balance Card */}
          <Card className="glass-card col-span-full md:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg text-muted-foreground">Total Balance</CardTitle>
                  <div className="mt-2 text-4xl font-bold text-primary">
                    {formatCurrency(mockCurrentUser.balance)}
                  </div>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <Wallet className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button className="gold-gradient h-12 font-semibold" asChild>
                  <Link href="/deposit">
                    <Plus className="mr-2 h-5 w-5" />
                    Deposit
                  </Link>
                </Button>
                <Button variant="outline" className="h-12 font-semibold" asChild>
                  <Link href="/withdraw">
                    <Minus className="mr-2 h-5 w-5" />
                    Withdraw
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Total Deposited</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">{formatCurrency(totalDeposited)}</div>
              <div className="mt-1 flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                All time
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Total Won</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{formatCurrency(totalWon)}</div>
              <div className="mt-1 flex items-center text-xs text-muted-foreground">
                <Trophy className="mr-1 h-3 w-3 text-primary" />
                {totalBets} bets
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Bonuses Banner */}
        {availableBonuses.length > 0 && (
          <Card className="glass-card mb-8 border-primary/50 bg-gradient-to-r from-primary/10 to-accent/10">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                  <Gift className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    {availableBonuses.length} Bonus{availableBonuses.length > 1 ? 'es' : ''} Available!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Claim up to {formatCurrency(availableBonuses.reduce((sum, b) => sum + b.amount, 0))} in rewards
                  </p>
                </div>
              </div>
              <Button className="gold-gradient" asChild>
                <Link href="/bonuses">
                  Claim Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Games Grid */}
        <div className="mb-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Play Games</h2>
            <Button variant="outline" asChild>
              <Link href="/games">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockGames.slice(0, 6).map((game) => (
              <Card
                key={game.id}
                className="group glass-card transition-smooth hover:scale-105 hover:border-primary/50 cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-3xl">
                      {game.icon}
                    </div>
                    {game.isLive && (
                      <Badge variant="outline" className="border-primary/50 bg-primary/10">
                        <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
                        LIVE
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="mt-3">{game.name}</CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Min: {formatCurrency(game.minBet)}</span>
                    <span className="font-semibold text-primary">{game.players.toLocaleString()} playing</span>
                  </div>
                  <Button className="w-full gold-gradient font-semibold" asChild>
                    <Link href={`/games/${game.type}`}>
                      <Zap className="mr-2 h-4 w-4" />
                      Play Now
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity & Bonuses */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Transactions */}
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" />
                  <CardTitle>Recent Transactions</CardTitle>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/transactions">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between rounded-lg border border-border/50 p-3 transition-colors hover:bg-accent/50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          transaction.type === 'deposit' || transaction.type === 'win'
                            ? 'bg-green-500/20'
                            : 'bg-red-500/20'
                        }`}
                      >
                        {transaction.type === 'deposit' || transaction.type === 'win' ? (
                          <TrendingUp className="h-5 w-5 text-green-500" />
                        ) : (
                          <TrendingDown className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold capitalize">{transaction.description}</div>
                        <div className="text-xs text-muted-foreground">{formatDate(transaction.timestamp)}</div>
                      </div>
                    </div>
                    <div className={`font-bold ${getTransactionColor(transaction.type)}`}>
                      {transaction.amount > 0 ? '+' : ''}
                      {formatCurrency(Math.abs(transaction.amount))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Bonuses */}
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <CardTitle>Active Bonuses</CardTitle>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/bonuses">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {availableBonuses.slice(0, 3).map((bonus) => (
                  <div
                    key={bonus.id}
                    className="rounded-lg border border-primary/30 bg-gradient-to-r from-primary/5 to-accent/5 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <Badge className="gold-gradient text-xs">{bonus.type.toUpperCase()}</Badge>
                      <span className="text-2xl font-bold text-primary">{formatCurrency(bonus.amount)}</span>
                    </div>
                    <h4 className="mb-1 font-semibold">{bonus.title}</h4>
                    <p className="mb-3 text-sm text-muted-foreground">{bonus.description}</p>
                    <Button size="sm" className="w-full gold-gradient">
                      Claim Now
                    </Button>
                  </div>
                ))}
                {availableBonuses.length === 0 && (
                  <div className="py-8 text-center text-muted-foreground">
                    <Gift className="mx-auto mb-2 h-12 w-12 opacity-50" />
                    <p>No bonuses available right now</p>
                    <p className="text-sm">Check back later for new offers!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
