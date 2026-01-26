'use client';

/**
 * Wingo Color Prediction Game
 *
 * A color prediction game where players bet on Red, Green, or Violet.
 * Features:
 * - Live countdown timer
 * - Betting panel with amount selection
 * - Recent results history
 * - Win/loss animation
 * - Real-time balance updates (mock)
 */

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { NavigationHeader } from '@/components/navigation-header';
import { formatCurrency, mockCurrentUser } from '@/lib/mock-data';
import {
  Timer,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  History as HistoryIcon,
  Info,
} from 'lucide-react';
import { toast } from 'sonner';

type WingoColor = 'red' | 'green' | 'violet';

interface WingoResult {
  round: number;
  color: WingoColor;
  number: number;
  timestamp: string;
}

// Mock recent results
const initialResults: WingoResult[] = [
  { round: 20250126105, color: 'green', number: 3, timestamp: new Date().toISOString() },
  { round: 20250126104, color: 'red', number: 7, timestamp: new Date().toISOString() },
  { round: 20250126103, color: 'violet', number: 0, timestamp: new Date().toISOString() },
  { round: 20250126102, color: 'green', number: 5, timestamp: new Date().toISOString() },
  { round: 20250126101, color: 'red', number: 9, timestamp: new Date().toISOString() },
];

export default function WingoGamePage() {
  const [balance, setBalance] = useState(mockCurrentUser.balance);
  const [betAmount, setBetAmount] = useState<number>(100);
  const [selectedColor, setSelectedColor] = useState<WingoColor | null>(null);
  const [countdown, setCountdown] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentRound, setCurrentRound] = useState(20250126106);
  const [results, setResults] = useState<WingoResult[]>(initialResults);
  const [lastResult, setLastResult] = useState<{ won: boolean; amount: number; color: WingoColor } | null>(null);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Round ended, generate result
          if (selectedColor && betAmount > 0) {
            handleRoundEnd();
          }
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedColor, betAmount]);

  const handleRoundEnd = () => {
    // Generate random result
    const colors: WingoColor[] = ['red', 'green', 'violet'];
    const resultColor = colors[Math.floor(Math.random() * colors.length)];
    const resultNumber = Math.floor(Math.random() * 10);

    const newResult: WingoResult = {
      round: currentRound,
      color: resultColor,
      number: resultNumber,
      timestamp: new Date().toISOString(),
    };

    setResults((prev) => [newResult, ...prev.slice(0, 9)]);
    setCurrentRound((prev) => prev + 1);

    // Check if player won
    if (selectedColor === resultColor) {
      const winAmount = betAmount * 3; // 3x multiplier
      setBalance((prev) => prev + winAmount);
      setLastResult({ won: true, amount: winAmount, color: resultColor });
      toast.success(`You won ${formatCurrency(winAmount)}!`, {
        description: `Correct prediction: ${resultColor.toUpperCase()}`,
      });
    } else {
      setLastResult({ won: false, amount: betAmount, color: resultColor });
      toast.error(`You lost ${formatCurrency(betAmount)}`, {
        description: `Result was: ${resultColor.toUpperCase()}`,
      });
    }

    // Reset bet
    setSelectedColor(null);
    setIsPlaying(false);

    // Clear last result after 5 seconds
    setTimeout(() => setLastResult(null), 5000);
  };

  const handlePlaceBet = (color: WingoColor) => {
    if (betAmount <= 0) {
      toast.error('Invalid bet amount');
      return;
    }

    if (betAmount > balance) {
      toast.error('Insufficient balance');
      return;
    }

    if (countdown < 5) {
      toast.error('Betting closed for this round');
      return;
    }

    setSelectedColor(color);
    setBalance((prev) => prev - betAmount);
    setIsPlaying(true);
    toast.success(`Bet placed: ${formatCurrency(betAmount)} on ${color.toUpperCase()}`);
  };

  const quickAmounts = [10, 50, 100, 500, 1000, 5000];

  const getColorClass = (color: WingoColor) => {
    switch (color) {
      case 'red':
        return 'bg-red-500 hover:bg-red-600';
      case 'green':
        return 'bg-green-500 hover:bg-green-600';
      case 'violet':
        return 'bg-purple-500 hover:bg-purple-600';
    }
  };

  const getColorBorder = (color: WingoColor) => {
    switch (color) {
      case 'red':
        return 'border-red-500';
      case 'green':
        return 'border-green-500';
      case 'violet':
        return 'border-purple-500';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader isAuthenticated showBalance />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Wingo 🎯</h1>
            <p className="text-muted-foreground">Color Prediction Game - Win 3x your bet!</p>
          </div>
          <Badge variant="outline" className="border-primary/50 bg-primary/10 px-4 py-2 text-base">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            LIVE
          </Badge>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Game Area */}
          <div className="lg:col-span-2">
            {/* Timer Card */}
            <Card className="glass-card mb-6">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="mb-2 text-sm text-muted-foreground">Round #{currentRound}</div>
                  <div className="mb-4 flex items-center justify-center gap-3">
                    <Timer className="h-6 w-6 text-primary" />
                    <div className="text-6xl font-bold text-primary">{countdown}s</div>
                  </div>
                  {countdown < 10 && (
                    <Badge variant="outline" className="border-yellow-500 bg-yellow-500/10 text-yellow-500">
                      Betting closes soon!
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Betting Panel */}
            <Card className="glass-card mb-6">
              <CardHeader>
                <CardTitle>Place Your Bet</CardTitle>
                <CardDescription>Choose a color and amount to predict</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Color Selection */}
                <div className="mb-6 grid grid-cols-3 gap-4">
                  <button
                    onClick={() => !isPlaying && handlePlaceBet('green')}
                    disabled={isPlaying || countdown < 5}
                    className={`group relative overflow-hidden rounded-xl p-6 text-white transition-all ${
                      selectedColor === 'green'
                        ? 'ring-4 ring-green-500 ring-offset-2 ring-offset-background'
                        : ''
                    } ${
                      isPlaying || countdown < 5
                        ? 'cursor-not-allowed opacity-50'
                        : 'hover:scale-105 active:scale-95'
                    } ${getColorClass('green')}`}
                  >
                    <div className="relative z-10">
                      <div className="mb-2 text-4xl font-bold">GREEN</div>
                      <div className="text-sm opacity-90">3x Multiplier</div>
                    </div>
                    {selectedColor === 'green' && (
                      <div className="absolute inset-0 animate-pulse bg-white/20" />
                    )}
                  </button>

                  <button
                    onClick={() => !isPlaying && handlePlaceBet('violet')}
                    disabled={isPlaying || countdown < 5}
                    className={`group relative overflow-hidden rounded-xl p-6 text-white transition-all ${
                      selectedColor === 'violet'
                        ? 'ring-4 ring-purple-500 ring-offset-2 ring-offset-background'
                        : ''
                    } ${
                      isPlaying || countdown < 5
                        ? 'cursor-not-allowed opacity-50'
                        : 'hover:scale-105 active:scale-95'
                    } ${getColorClass('violet')}`}
                  >
                    <div className="relative z-10">
                      <div className="mb-2 text-4xl font-bold">VIOLET</div>
                      <div className="text-sm opacity-90">3x Multiplier</div>
                    </div>
                    {selectedColor === 'violet' && (
                      <div className="absolute inset-0 animate-pulse bg-white/20" />
                    )}
                  </button>

                  <button
                    onClick={() => !isPlaying && handlePlaceBet('red')}
                    disabled={isPlaying || countdown < 5}
                    className={`group relative overflow-hidden rounded-xl p-6 text-white transition-all ${
                      selectedColor === 'red'
                        ? 'ring-4 ring-red-500 ring-offset-2 ring-offset-background'
                        : ''
                    } ${
                      isPlaying || countdown < 5
                        ? 'cursor-not-allowed opacity-50'
                        : 'hover:scale-105 active:scale-95'
                    } ${getColorClass('red')}`}
                  >
                    <div className="relative z-10">
                      <div className="mb-2 text-4xl font-bold">RED</div>
                      <div className="text-sm opacity-90">3x Multiplier</div>
                    </div>
                    {selectedColor === 'red' && (
                      <div className="absolute inset-0 animate-pulse bg-white/20" />
                    )}
                  </button>
                </div>

                {/* Bet Amount */}
                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium">Bet Amount</label>
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    disabled={isPlaying}
                    className="h-12 text-lg"
                    min={10}
                    max={balance}
                  />
                </div>

                {/* Quick Amounts */}
                <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {quickAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      size="sm"
                      onClick={() => setBetAmount(amount)}
                      disabled={isPlaying}
                      className={betAmount === amount ? 'border-primary bg-primary/10' : ''}
                    >
                      {amount >= 1000 ? `₹${amount / 1000}K` : `₹${amount}`}
                    </Button>
                  ))}
                </div>

                {/* Current Bet Info */}
                {isPlaying && selectedColor && (
                  <div className="rounded-lg border border-primary/50 bg-primary/10 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">Active Bet</div>
                        <div className="text-lg font-bold">
                          {formatCurrency(betAmount)} on{' '}
                          <span className="uppercase text-primary">{selectedColor}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Potential Win</div>
                        <div className="text-lg font-bold text-primary">{formatCurrency(betAmount * 3)}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Info */}
                <div className="mt-4 flex items-start gap-2 rounded-lg bg-blue-500/10 p-3 text-sm">
                  <Info className="h-4 w-4 flex-shrink-0 text-blue-500" />
                  <p className="text-blue-500">
                    Win 3x your bet if you predict the correct color! Betting closes 5 seconds before round ends.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Last Result */}
            {lastResult && (
              <Card
                className={`glass-card animate-slide-up border-2 ${
                  lastResult.won ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    {lastResult.won ? (
                      <CheckCircle2 className="h-12 w-12 text-green-500" />
                    ) : (
                      <XCircle className="h-12 w-12 text-red-500" />
                    )}
                    <div>
                      <div className="text-2xl font-bold">
                        {lastResult.won ? 'You Won!' : 'You Lost'}
                      </div>
                      <div className="text-lg">
                        {lastResult.won ? '+' : '-'}
                        {formatCurrency(lastResult.amount)} • Result: {lastResult.color.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Balance Card */}
            <Card className="glass-card mb-6">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Your Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{formatCurrency(balance)}</div>
                <Button className="mt-4 w-full gold-gradient" size="sm">
                  + Add Funds
                </Button>
              </CardContent>
            </Card>

            {/* Recent Results */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <HistoryIcon className="h-5 w-5 text-primary" />
                  <CardTitle>Recent Results</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {results.map((result) => (
                    <div
                      key={result.round}
                      className={`flex items-center justify-between rounded-lg border-2 p-3 ${getColorBorder(
                        result.color
                      )}`}
                    >
                      <div>
                        <div className="text-xs text-muted-foreground">#{result.round}</div>
                        <div className="font-bold uppercase">{result.color}</div>
                      </div>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${getColorClass(
                          result.color
                        )} text-lg font-bold text-white`}
                      >
                        {result.number}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
