'use client';

/**
 * Dragon vs Tiger Card Game
 *
 * Classic card comparison game where players bet on Dragon, Tiger, or Tie.
 * Features:
 * - Card reveal animation
 * - Betting panel with multiple options
 * - Recent results history
 * - Live game statistics
 */

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { NavigationHeader } from '@/components/navigation-header';
import { formatCurrency, mockCurrentUser } from '@/lib/mock-data';
import { Timer, TrendingUp, CheckCircle2, XCircle, History as HistoryIcon, Flame } from 'lucide-react';
import { toast } from 'sonner';

type BetOption = 'dragon' | 'tiger' | 'tie';
type CardSuit = '♠' | '♥' | '♦' | '♣';

interface GameCard {
  value: string;
  suit: CardSuit;
  numericValue: number;
}

interface GameResult {
  round: number;
  winner: BetOption;
  dragonCard: GameCard;
  tigerCard: GameCard;
  timestamp: string;
}

const cardValues = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const cardSuits: CardSuit[] = ['♠', '♥', '♦', '♣'];

// Generate random card
const generateCard = (): GameCard => {
  const value = cardValues[Math.floor(Math.random() * cardValues.length)];
  const suit = cardSuits[Math.floor(Math.random() * cardSuits.length)];
  const numericValue = value === 'A' ? 1 : value === 'J' ? 11 : value === 'Q' ? 12 : value === 'K' ? 13 : parseInt(value);
  return { value, suit, numericValue };
};

// Mock initial results
const initialResults: GameResult[] = [
  {
    round: 202501261050,
    winner: 'dragon',
    dragonCard: { value: 'K', suit: '♠', numericValue: 13 },
    tigerCard: { value: '7', suit: '♥', numericValue: 7 },
    timestamp: new Date().toISOString(),
  },
  {
    round: 202501261049,
    winner: 'tiger',
    dragonCard: { value: '5', suit: '♦', numericValue: 5 },
    tigerCard: { value: 'Q', suit: '♣', numericValue: 12 },
    timestamp: new Date().toISOString(),
  },
  {
    round: 202501261048,
    winner: 'tie',
    dragonCard: { value: '9', suit: '♥', numericValue: 9 },
    tigerCard: { value: '9', suit: '♠', numericValue: 9 },
    timestamp: new Date().toISOString(),
  },
];

export default function DragonTigerGamePage() {
  const [balance, setBalance] = useState(mockCurrentUser.balance);
  const [betAmount, setBetAmount] = useState<number>(100);
  const [selectedBet, setSelectedBet] = useState<BetOption | null>(null);
  const [countdown, setCountdown] = useState(45);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [currentRound, setCurrentRound] = useState(202501261051);
  const [results, setResults] = useState<GameResult[]>(initialResults);
  const [dragonCard, setDragonCard] = useState<GameCard | null>(null);
  const [tigerCard, setTigerCard] = useState<GameCard | null>(null);
  const [lastResult, setLastResult] = useState<{ won: boolean; amount: number; winner: BetOption } | null>(null);

  // Countdown timer
  useEffect(() => {
    if (isRevealing) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Round ended
          handleRoundEnd();
          return 45;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRevealing]);

  const handleRoundEnd = () => {
    if (!selectedBet || betAmount <= 0) {
      setCurrentRound((prev) => prev + 1);
      return;
    }

    setIsRevealing(true);

    // Generate cards with delay for animation
    setTimeout(() => {
      const dragon = generateCard();
      const tiger = generateCard();

      setDragonCard(dragon);
      setTigerCard(tiger);

      // Determine winner
      let winner: BetOption;
      if (dragon.numericValue > tiger.numericValue) {
        winner = 'dragon';
      } else if (tiger.numericValue > dragon.numericValue) {
        winner = 'tiger';
      } else {
        winner = 'tie';
      }

      const newResult: GameResult = {
        round: currentRound,
        winner,
        dragonCard: dragon,
        tigerCard: tiger,
        timestamp: new Date().toISOString(),
      };

      setResults((prev) => [newResult, ...prev.slice(0, 9)]);

      // Check if player won
      setTimeout(() => {
        if (selectedBet === winner) {
          const winAmount = winner === 'tie' ? betAmount * 8 : betAmount * 2;
          setBalance((prev) => prev + winAmount);
          setLastResult({ won: true, amount: winAmount, winner });
          toast.success(`You won ${formatCurrency(winAmount)}!`, {
            description: `Correct prediction: ${winner.toUpperCase()}`,
          });
        } else {
          setLastResult({ won: false, amount: betAmount, winner });
          toast.error(`You lost ${formatCurrency(betAmount)}`, {
            description: `Winner was: ${winner.toUpperCase()}`,
          });
        }

        // Reset game state
        setTimeout(() => {
          setDragonCard(null);
          setTigerCard(null);
          setSelectedBet(null);
          setIsPlaying(false);
          setIsRevealing(false);
          setCurrentRound((prev) => prev + 1);
          setLastResult(null);
        }, 4000);
      }, 2000);
    }, 1000);
  };

  const handlePlaceBet = (option: BetOption) => {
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

    if (isRevealing) {
      toast.error('Please wait for current round to finish');
      return;
    }

    setSelectedBet(option);
    setBalance((prev) => prev - betAmount);
    setIsPlaying(true);
    toast.success(
      `Bet placed: ${formatCurrency(betAmount)} on ${option.toUpperCase()} (${option === 'tie' ? '8x' : '2x'})`
    );
  };

  const quickAmounts = [50, 100, 500, 1000, 5000, 10000];

  const getCardColor = (suit: CardSuit) => {
    return suit === '♥' || suit === '♦' ? 'text-red-500' : 'text-white';
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader isAuthenticated showBalance />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dragon vs Tiger 🐉</h1>
            <p className="text-muted-foreground">Classic card battle - Win 2x or 8x your bet!</p>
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
                  {countdown < 10 && !isRevealing && (
                    <Badge variant="outline" className="border-yellow-500 bg-yellow-500/10 text-yellow-500">
                      Betting closes soon!
                    </Badge>
                  )}
                  {isRevealing && (
                    <Badge variant="outline" className="border-primary/50 bg-primary/10">
                      <Flame className="mr-1 h-4 w-4" />
                      Revealing cards...
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Game Table */}
            <Card className="glass-card mb-6">
              <CardContent className="p-8">
                <div className="grid grid-cols-3 gap-8">
                  {/* Dragon Side */}
                  <div className="text-center">
                    <div className="mb-4 text-2xl font-bold text-red-500">🐉 DRAGON</div>
                    {dragonCard ? (
                      <div className="animate-slide-up mx-auto flex h-40 w-28 items-center justify-center rounded-xl border-4 border-red-500 bg-white shadow-2xl">
                        <div className="text-center">
                          <div className={`text-5xl font-bold ${getCardColor(dragonCard.suit)}`}>
                            {dragonCard.value}
                          </div>
                          <div className={`text-3xl ${getCardColor(dragonCard.suit)}`}>{dragonCard.suit}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="mx-auto h-40 w-28 rounded-xl border-2 border-dashed border-muted-foreground/30 bg-background/50" />
                    )}
                  </div>

                  {/* VS */}
                  <div className="flex items-center justify-center">
                    <div className="text-4xl font-bold text-muted-foreground">VS</div>
                  </div>

                  {/* Tiger Side */}
                  <div className="text-center">
                    <div className="mb-4 text-2xl font-bold text-blue-500">🐯 TIGER</div>
                    {tigerCard ? (
                      <div className="animate-slide-up mx-auto flex h-40 w-28 items-center justify-center rounded-xl border-4 border-blue-500 bg-white shadow-2xl">
                        <div className="text-center">
                          <div className={`text-5xl font-bold ${getCardColor(tigerCard.suit)}`}>{tigerCard.value}</div>
                          <div className={`text-3xl ${getCardColor(tigerCard.suit)}`}>{tigerCard.suit}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="mx-auto h-40 w-28 rounded-xl border-2 border-dashed border-muted-foreground/30 bg-background/50" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Betting Panel */}
            <Card className="glass-card mb-6">
              <CardHeader>
                <CardTitle>Place Your Bet</CardTitle>
                <CardDescription>Choose your side and bet amount</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Betting Options */}
                <div className="mb-6 grid grid-cols-3 gap-4">
                  <button
                    onClick={() => !isPlaying && !isRevealing && handlePlaceBet('dragon')}
                    disabled={isPlaying || isRevealing || countdown < 5}
                    className={`rounded-xl border-2 bg-red-500 p-6 text-white transition-all hover:bg-red-600 ${
                      selectedBet === 'dragon' ? 'ring-4 ring-red-500 ring-offset-2 ring-offset-background' : ''
                    } ${isPlaying || isRevealing || countdown < 5 ? 'cursor-not-allowed opacity-50' : ''}`}
                  >
                    <div className="mb-2 text-4xl">🐉</div>
                    <div className="mb-1 text-xl font-bold">DRAGON</div>
                    <div className="text-sm opacity-90">2x Payout</div>
                  </button>

                  <button
                    onClick={() => !isPlaying && !isRevealing && handlePlaceBet('tie')}
                    disabled={isPlaying || isRevealing || countdown < 5}
                    className={`rounded-xl border-2 bg-purple-500 p-6 text-white transition-all hover:bg-purple-600 ${
                      selectedBet === 'tie' ? 'ring-4 ring-purple-500 ring-offset-2 ring-offset-background' : ''
                    } ${isPlaying || isRevealing || countdown < 5 ? 'cursor-not-allowed opacity-50' : ''}`}
                  >
                    <div className="mb-2 text-4xl">🤝</div>
                    <div className="mb-1 text-xl font-bold">TIE</div>
                    <div className="text-sm opacity-90">8x Payout</div>
                  </button>

                  <button
                    onClick={() => !isPlaying && !isRevealing && handlePlaceBet('tiger')}
                    disabled={isPlaying || isRevealing || countdown < 5}
                    className={`rounded-xl border-2 bg-blue-500 p-6 text-white transition-all hover:bg-blue-600 ${
                      selectedBet === 'tiger' ? 'ring-4 ring-blue-500 ring-offset-2 ring-offset-background' : ''
                    } ${isPlaying || isRevealing || countdown < 5 ? 'cursor-not-allowed opacity-50' : ''}`}
                  >
                    <div className="mb-2 text-4xl">🐯</div>
                    <div className="mb-1 text-xl font-bold">TIGER</div>
                    <div className="text-sm opacity-90">2x Payout</div>
                  </button>
                </div>

                {/* Bet Amount */}
                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium">Bet Amount</label>
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    disabled={isPlaying || isRevealing}
                    className="h-12 text-lg"
                    min={50}
                    max={balance}
                  />
                </div>

                {/* Quick Amounts */}
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {quickAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      size="sm"
                      onClick={() => setBetAmount(amount)}
                      disabled={isPlaying || isRevealing}
                      className={betAmount === amount ? 'border-primary bg-primary/10' : ''}
                    >
                      {amount >= 1000 ? `₹${amount / 1000}K` : `₹${amount}`}
                    </Button>
                  ))}
                </div>

                {/* Current Bet Info */}
                {isPlaying && selectedBet && (
                  <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">Active Bet</div>
                        <div className="text-lg font-bold">
                          {formatCurrency(betAmount)} on{' '}
                          <span className="uppercase text-primary">{selectedBet}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Potential Win</div>
                        <div className="text-lg font-bold text-primary">
                          {formatCurrency(betAmount * (selectedBet === 'tie' ? 8 : 2))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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
                      <div className="text-2xl font-bold">{lastResult.won ? 'You Won!' : 'You Lost'}</div>
                      <div className="text-lg">
                        {lastResult.won ? '+' : '-'}
                        {formatCurrency(lastResult.amount)} • Winner: {lastResult.winner.toUpperCase()}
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
                      className={`rounded-lg border-2 p-3 ${
                        result.winner === 'dragon'
                          ? 'border-red-500 bg-red-500/10'
                          : result.winner === 'tiger'
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-purple-500 bg-purple-500/10'
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">#{result.round}</div>
                        <Badge
                          className={`${
                            result.winner === 'dragon'
                              ? 'bg-red-500'
                              : result.winner === 'tiger'
                              ? 'bg-blue-500'
                              : 'bg-purple-500'
                          } text-white`}
                        >
                          {result.winner.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-around text-sm">
                        <div className="text-center">
                          <div className="font-bold">🐉 {result.dragonCard.value}</div>
                          <div className={getCardColor(result.dragonCard.suit)}>{result.dragonCard.suit}</div>
                        </div>
                        <div className="text-muted-foreground">vs</div>
                        <div className="text-center">
                          <div className="font-bold">🐯 {result.tigerCard.value}</div>
                          <div className={getCardColor(result.tigerCard.suit)}>{result.tigerCard.suit}</div>
                        </div>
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
