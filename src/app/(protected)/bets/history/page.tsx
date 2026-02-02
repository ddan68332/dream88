'use client';

/**
 * Bet History Page
 *
 * View all betting records with details
 */

import { useState } from 'react';
import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowLeft,
  Search,
  TrendingUp,
  TrendingDown,
  History,
  Trophy,
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, formatDate, mockTransactions, mockGames } from '@/lib/mock-data';

export default function BetHistoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGame, setFilterGame] = useState('all');

  // Filter bet-related transactions
  const betTransactions = mockTransactions.filter(
    (t) => t.type === 'bet' || t.type === 'win'
  );

  const filteredBets = betTransactions.filter((bet) => {
    const matchesSearch =
      bet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bet.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGame =
      filterGame === 'all' ||
      bet.description.toLowerCase().includes(filterGame.toLowerCase());

    return matchesSearch && matchesGame;
  });

  // Calculate stats
  const totalBets = betTransactions.filter((t) => t.type === 'bet').length;
  const totalWins = betTransactions.filter((t) => t.type === 'win').length;
  const winRate = totalBets > 0 ? ((totalWins / totalBets) * 100).toFixed(1) : '0';

  const totalBetAmount = betTransactions
    .filter((t) => t.type === 'bet')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalWinAmount = betTransactions
    .filter((t) => t.type === 'win')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalWinAmount - totalBetAmount;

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
            <h1 className="text-3xl font-bold">Bet History</h1>
            <p className="text-muted-foreground">View all your betting records</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Bets</p>
                  <p className="text-2xl font-bold">{totalBets}</p>
                </div>
                <History className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Wins</p>
                  <p className="text-2xl font-bold text-green-500">{totalWins}</p>
                </div>
                <Trophy className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Win Rate</p>
                  <p className="text-2xl font-bold text-primary">{winRate}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Net P/L</p>
                  <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {formatCurrency(netProfit)}
                  </p>
                </div>
                {netProfit >= 0 ? (
                  <TrendingUp className="h-8 w-8 text-green-500" />
                ) : (
                  <TrendingDown className="h-8 w-8 text-red-500" />
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="glass-card mb-6">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Search and filter your bets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search bets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Game Filter */}
              <Select value={filterGame} onValueChange={setFilterGame}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Game" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  {mockGames.map((game) => (
                    <SelectItem key={game.id} value={game.type}>
                      {game.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Bet History Table */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Betting Records ({filteredBets.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredBets.map((bet) => {
                const isWin = bet.type === 'win';
                return (
                  <div
                    key={bet.id}
                    className="flex flex-col gap-3 rounded-lg border border-border/50 p-4 transition-colors hover:bg-accent/50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                          isWin ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}
                      >
                        {isWin ? (
                          <Trophy className="h-5 w-5 text-green-500" />
                        ) : (
                          <TrendingDown className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold capitalize">{bet.description}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatDate(bet.timestamp)} · Round ID: {bet.id.slice(0, 8)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <Badge
                        variant={isWin ? 'default' : 'secondary'}
                        className={isWin ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}
                      >
                        {isWin ? 'WIN' : 'BET'}
                      </Badge>
                      <div className={`text-lg font-bold ${isWin ? 'text-green-500' : 'text-red-500'}`}>
                        {isWin ? '+' : '-'}
                        {formatCurrency(Math.abs(bet.amount))}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredBets.length === 0 && (
                <div className="py-12 text-center text-muted-foreground">
                  <History className="mx-auto mb-4 h-16 w-16 opacity-50" />
                  <p className="text-lg font-semibold">No bets found</p>
                  <p className="text-sm">Try adjusting your filters or search query</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
