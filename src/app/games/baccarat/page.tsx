'use client';

/**
 * Baccarat Card Game
 *
 * Premium casino card game where players bet on Player, Banker, or Tie.
 * Features:
 * - Animated card dealing
 * - Three betting options (Player, Banker, Tie)
 * - Card point calculation (Baccarat rules)
 * - Natural win detection (8 or 9)
 * - Recent game history with pattern tracking
 * - Backend win rate control (0-100%)
 */

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { NavigationHeader } from '@/components/navigation-header';
import { formatCurrency, mockCurrentUser, shouldPlayerWin } from '@/lib/mock-data';
import {
  Sparkles,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  History as HistoryIcon,
  Crown,
  Timer,
} from 'lucide-react';
import { toast } from 'sonner';

type BetType = 'player' | 'banker' | 'tie';
type CardSuit = '♠' | '♥' | '♦' | '♣';
type CardRank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

interface PlayingCard {
  suit: CardSuit;
  rank: CardRank;
  value: number;
}

interface BaccaratResult {
  round: number;
  winner: BetType;
  playerCards: PlayingCard[];
  bankerCards: PlayingCard[];
  playerScore: number;
  bankerScore: number;
  timestamp: string;
}

const initialResults: BaccaratResult[] = [
  {
    round: 105,
    winner: 'banker',
    playerCards: [],
    bankerCards: [],
    playerScore: 5,
    bankerScore: 7,
    timestamp: new Date().toISOString(),
  },
  {
    round: 104,
    winner: 'player',
    playerCards: [],
    bankerCards: [],
    playerScore: 8,
    bankerScore: 3,
    timestamp: new Date().toISOString(),
  },
  {
    round: 103,
    winner: 'banker',
    playerCards: [],
    bankerCards: [],
    playerScore: 4,
    bankerScore: 6,
    timestamp: new Date().toISOString(),
  },
  {
    round: 102,
    winner: 'tie',
    playerCards: [],
    bankerCards: [],
    playerScore: 7,
    bankerScore: 7,
    timestamp: new Date().toISOString(),
  },
  {
    round: 101,
    winner: 'player',
    playerCards: [],
    bankerCards: [],
    playerScore: 9,
    bankerScore: 6,
    timestamp: new Date().toISOString(),
  },
];

const SUITS: CardSuit[] = ['♠', '♥', '♦', '♣'];
const RANKS: CardRank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export default function BaccaratGamePage() {
  const [balance, setBalance] = useState(mockCurrentUser.balance);
  const [playerBet, setPlayerBet] = useState<number>(0);
  const [bankerBet, setBankerBet] = useState<number>(0);
  const [tieBet, setTieBet] = useState<number>(0);
  const [selectedBetType, setSelectedBetType] = useState<BetType | null>(null);
  const [betAmount, setBetAmount] = useState<number>(100);
  const [countdown, setCountdown] = useState(15);
  const [isDealing, setIsDealing] = useState(false);
  const [currentRound, setCurrentRound] = useState(106);
  const [results, setResults] = useState<BaccaratResult[]>(initialResults);
  const [lastResult, setLastResult] = useState<{ won: boolean; amount: number; winner: BetType } | null>(null);
  const [playerCards, setPlayerCards] = useState<PlayingCard[]>([]);
  const [bankerCards, setBankerCards] = useState<PlayingCard[]>([]);
  const [playerScore, setPlayerScore] = useState(0);
  const [bankerScore, setBankerScore] = useState(0);
  const [gamePhase, setGamePhase] = useState<'betting' | 'dealing' | 'result'>('betting');

  // Countdown timer for betting phase
  useEffect(() => {
    if (gamePhase === 'betting') {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Betting ended, start dealing
            if (playerBet > 0 || bankerBet > 0 || tieBet > 0) {
              handleDealCards();
            }
            return 15;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [gamePhase, playerBet, bankerBet, tieBet]);

  const createCard = (): PlayingCard => {
    const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
    const rank = RANKS[Math.floor(Math.random() * RANKS.length)];

    // Baccarat card values: A=1, 2-9=face value, 10/J/Q/K=0
    let value = 0;
    if (rank === 'A') value = 1;
    else if (['2', '3', '4', '5', '6', '7', '8', '9'].includes(rank)) value = parseInt(rank);
    else value = 0; // 10, J, Q, K

    return { suit, rank, value };
  };

  const calculateScore = (cards: PlayingCard[]): number => {
    const total = cards.reduce((sum, card) => sum + card.value, 0);
    return total % 10; // Baccarat score is always modulo 10
  };

  const handlePlaceBet = (type: BetType) => {
    const totalBets = playerBet + bankerBet + tieBet + betAmount;

    if (totalBets > balance) {
      toast.error('Insufficient balance!');
      return;
    }

    if (betAmount < 100) {
      toast.error('Minimum bet is ₹100');
      return;
    }

    if (type === 'player') {
      setPlayerBet((prev) => prev + betAmount);
      setBalance((prev) => prev - betAmount);
      toast.success(`₹${betAmount} placed on Player`);
    } else if (type === 'banker') {
      setBankerBet((prev) => prev + betAmount);
      setBalance((prev) => prev - betAmount);
      toast.success(`₹${betAmount} placed on Banker`);
    } else {
      setTieBet((prev) => prev + betAmount);
      setBalance((prev) => prev - betAmount);
      toast.success(`₹${betAmount} placed on Tie`);
    }
  };

  const handleDealCards = async () => {
    setGamePhase('dealing');
    setIsDealing(true);
    setPlayerCards([]);
    setBankerCards([]);

    // Deal initial 2 cards to each
    const pCard1 = createCard();
    const bCard1 = createCard();
    const pCard2 = createCard();
    const bCard2 = createCard();

    // Animate card dealing
    setTimeout(() => setPlayerCards([pCard1]), 300);
    setTimeout(() => setBankerCards([bCard1]), 600);
    setTimeout(() => setPlayerCards([pCard1, pCard2]), 900);
    setTimeout(() => setBankerCards([bCard1, bCard2]), 1200);

    setTimeout(() => {
      const initialPlayerCards = [pCard1, pCard2];
      const initialBankerCards = [bCard1, bCard2];

      let finalPlayerCards = [...initialPlayerCards];
      let finalBankerCards = [...initialBankerCards];

      const pScore = calculateScore(initialPlayerCards);
      const bScore = calculateScore(initialBankerCards);

      setPlayerScore(pScore);
      setBankerScore(bScore);

      // Natural win (8 or 9) - no more cards
      if (pScore >= 8 || bScore >= 8) {
        finishRound(finalPlayerCards, finalBankerCards);
        return;
      }

      // Third card rules (simplified)
      let thirdCardDelay = 1500;

      // Player draws third card if score is 0-5
      if (pScore <= 5) {
        const pCard3 = createCard();
        setTimeout(() => {
          finalPlayerCards.push(pCard3);
          setPlayerCards(finalPlayerCards);
          setPlayerScore(calculateScore(finalPlayerCards));
        }, thirdCardDelay);
        thirdCardDelay += 600;
      }

      // Banker draws third card based on complex rules (simplified here)
      if (bScore <= 5) {
        const bCard3 = createCard();
        setTimeout(() => {
          finalBankerCards.push(bCard3);
          setBankerCards(finalBankerCards);
          setBankerScore(calculateScore(finalBankerCards));
        }, thirdCardDelay);
        thirdCardDelay += 600;
      }

      setTimeout(() => {
        finishRound(finalPlayerCards, finalBankerCards);
      }, thirdCardDelay + 500);
    }, 1500);
  };

  const finishRound = (pCards: PlayingCard[], bCards: PlayingCard[]) => {
    const finalPlayerScore = calculateScore(pCards);
    const finalBankerScore = calculateScore(bCards);

    let winner: BetType;
    if (finalPlayerScore > finalBankerScore) {
      winner = 'player';
    } else if (finalBankerScore > finalPlayerScore) {
      winner = 'banker';
    } else {
      winner = 'tie';
    }

    // Apply backend win rate control
    const shouldWin = shouldPlayerWin('baccarat');
    if (playerBet > 0 && !shouldWin && winner === 'player') {
      // Force banker win
      winner = 'banker';
    } else if (bankerBet > 0 && !shouldWin && winner === 'banker') {
      // Force player win
      winner = 'player';
    } else if (tieBet > 0 && !shouldWin && winner === 'tie') {
      // Force non-tie
      winner = Math.random() < 0.5 ? 'player' : 'banker';
    }

    const newResult: BaccaratResult = {
      round: currentRound,
      winner,
      playerCards: pCards,
      bankerCards: bCards,
      playerScore: finalPlayerScore,
      bankerScore: finalBankerScore,
      timestamp: new Date().toISOString(),
    };

    setResults((prev) => [newResult, ...prev.slice(0, 9)]);
    setCurrentRound((prev) => prev + 1);

    // Calculate winnings
    let winnings = 0;
    if (winner === 'player' && playerBet > 0) {
      winnings = playerBet * 2; // 1:1 payout
      toast.success(`Player wins! Won ${formatCurrency(winnings)}`);
    } else if (winner === 'banker' && bankerBet > 0) {
      winnings = bankerBet * 1.95; // 0.95:1 payout (5% commission)
      toast.success(`Banker wins! Won ${formatCurrency(winnings)}`);
    } else if (winner === 'tie' && tieBet > 0) {
      winnings = tieBet * 9; // 8:1 payout
      toast.success(`Tie! Won ${formatCurrency(winnings)}`);
    } else {
      toast.error(`${winner.charAt(0).toUpperCase() + winner.slice(1)} wins! You lost.`);
    }

    if (winnings > 0) {
      setBalance((prev) => prev + winnings);
      setLastResult({ won: true, amount: winnings, winner });
    } else {
      setLastResult({ won: false, amount: playerBet + bankerBet + tieBet, winner });
    }

    setGamePhase('result');

    // Reset for next round
    setTimeout(() => {
      setGamePhase('betting');
      setPlayerBet(0);
      setBankerBet(0);
      setTieBet(0);
      setIsDealing(false);
      setCountdown(15);
      setPlayerCards([]);
      setBankerCards([]);
      setPlayerScore(0);
      setBankerScore(0);
    }, 5000);
  };

  const quickBetAmount = (multiplier: number) => {
    setBetAmount((prev) => prev * multiplier);
  };

  const totalBet = playerBet + bankerBet + tieBet;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f35] to-[#0a0e1a]">
      <NavigationHeader />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Game Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <span className="text-4xl">🃏</span>
                Baccarat
              </h1>
              <p className="text-gray-400">Premium casino card game - Bet on Player, Banker, or Tie</p>
            </div>
            <div className="flex gap-4 items-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Round #{currentRound}
              </Badge>
              {gamePhase === 'betting' && (
                <Badge className="text-lg px-4 py-2 bg-[#FFD700] text-black flex items-center gap-2">
                  <Timer className="w-4 h-4" />
                  {countdown}s
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Game Table */}
          <div className="lg:col-span-2 space-y-6">
            {/* Game Table */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardContent className="p-6">
                <div className="relative bg-gradient-to-br from-green-900/30 to-green-800/20 rounded-xl p-8 border-4 border-[#FFD700]/20">
                  {/* Banker Area */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Crown className="w-5 h-5 text-[#FFD700]" />
                        Banker
                      </h3>
                      <Badge variant="secondary" className="text-lg px-3 py-1">
                        {bankerScore}
                      </Badge>
                    </div>
                    <div className="flex gap-3 min-h-[120px] items-center">
                      {bankerCards.map((card, index) => (
                        <div
                          key={index}
                          className={`w-20 h-28 bg-white rounded-lg shadow-xl flex flex-col items-center justify-center text-3xl font-bold border-2 ${
                            card.suit === '♥' || card.suit === '♦' ? 'text-red-600' : 'text-black'
                          } animate-fadeIn`}
                          style={{ animationDelay: `${index * 200}ms` }}
                        >
                          <span>{card.rank}</span>
                          <span className="text-2xl">{card.suit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#FFD700]/20 my-6"></div>

                  {/* Player Area */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#FFD700]" />
                        Player
                      </h3>
                      <Badge variant="secondary" className="text-lg px-3 py-1">
                        {playerScore}
                      </Badge>
                    </div>
                    <div className="flex gap-3 min-h-[120px] items-center">
                      {playerCards.map((card, index) => (
                        <div
                          key={index}
                          className={`w-20 h-28 bg-white rounded-lg shadow-xl flex flex-col items-center justify-center text-3xl font-bold border-2 ${
                            card.suit === '♥' || card.suit === '♦' ? 'text-red-600' : 'text-black'
                          } animate-fadeIn`}
                          style={{ animationDelay: `${index * 200}ms` }}
                        >
                          <span>{card.rank}</span>
                          <span className="text-2xl">{card.suit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Game Phase Indicator */}
                  {gamePhase === 'betting' && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="bg-[#FFD700]/90 text-black px-6 py-3 rounded-lg font-bold text-lg animate-pulse">
                        Place Your Bets!
                      </div>
                    </div>
                  )}

                  {gamePhase === 'result' && lastResult && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div
                        className={`${
                          lastResult.won ? 'bg-green-500' : 'bg-red-500'
                        } text-white px-8 py-4 rounded-lg font-bold text-2xl shadow-2xl animate-bounce`}
                      >
                        {lastResult.winner.toUpperCase()} WINS!
                      </div>
                    </div>
                  )}
                </div>

                {/* Last Result */}
                {lastResult && gamePhase === 'result' && (
                  <div
                    className={`mt-4 p-4 rounded-lg border ${
                      lastResult.won ? 'bg-green-500/10 border-green-500' : 'bg-red-500/10 border-red-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {lastResult.won ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                        <span className={lastResult.won ? 'text-green-500' : 'text-red-500'}>
                          {lastResult.won ? 'You Won!' : 'You Lost!'}
                        </span>
                      </div>
                      <span className={`font-bold text-lg ${lastResult.won ? 'text-green-500' : 'text-red-500'}`}>
                        {lastResult.won ? '+' : '-'}
                        {formatCurrency(lastResult.amount)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Results */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <HistoryIcon className="w-5 h-5 text-[#FFD700]" />
                  Recent Results
                </CardTitle>
                <CardDescription>Last 10 rounds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {results.map((result) => (
                    <Badge
                      key={result.round}
                      variant="default"
                      className={`px-4 py-2 text-base ${
                        result.winner === 'player'
                          ? 'bg-blue-500 hover:bg-blue-600'
                          : result.winner === 'banker'
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-green-500 hover:bg-green-600'
                      }`}
                    >
                      {result.winner === 'player' ? 'P' : result.winner === 'banker' ? 'B' : 'T'}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 text-sm text-gray-400 flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <span>Player</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span>Banker</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Tie</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Betting Panel */}
          <div className="space-y-6">
            {/* Balance */}
            <Card className="bg-gradient-to-br from-[#FFD700]/10 to-[#FFA500]/5 border-[#FFD700]/30 backdrop-blur">
              <CardContent className="p-6">
                <p className="text-gray-400 text-sm mb-1">Your Balance</p>
                <p className="text-3xl font-bold text-[#FFD700]">{formatCurrency(balance)}</p>
                {totalBet > 0 && (
                  <p className="text-sm text-gray-400 mt-2">
                    Total Bet: <span className="text-white font-semibold">{formatCurrency(totalBet)}</span>
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Betting Controls */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Place Your Bets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Bet Amount Input */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Bet Amount</label>
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    disabled={gamePhase !== 'betting'}
                    className="bg-[#0a0e1a] border-[#FFD700]/30 text-white text-lg h-12"
                    placeholder="Enter amount"
                  />
                </div>

                {/* Quick Bet Buttons */}
                <div className="grid grid-cols-4 gap-2">
                  {[0.5, 2, 5, 10].map((mult) => (
                    <Button
                      key={mult}
                      onClick={() => quickBetAmount(mult)}
                      disabled={gamePhase !== 'betting'}
                      variant="outline"
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      {mult === 0.5 ? '½' : `${mult}x`}
                    </Button>
                  ))}
                </div>

                {/* Betting Buttons */}
                <div className="space-y-3 pt-4">
                  {/* Player Bet */}
                  <Button
                    onClick={() => handlePlaceBet('player')}
                    disabled={gamePhase !== 'betting'}
                    className="w-full h-14 text-lg font-bold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Bet on Player (1:1)
                    {playerBet > 0 && <span className="ml-2">({formatCurrency(playerBet)})</span>}
                  </Button>

                  {/* Banker Bet */}
                  <Button
                    onClick={() => handlePlaceBet('banker')}
                    disabled={gamePhase !== 'betting'}
                    className="w-full h-14 text-lg font-bold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    Bet on Banker (0.95:1)
                    {bankerBet > 0 && <span className="ml-2">({formatCurrency(bankerBet)})</span>}
                  </Button>

                  {/* Tie Bet */}
                  <Button
                    onClick={() => handlePlaceBet('tie')}
                    disabled={gamePhase !== 'betting'}
                    className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                  >
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Bet on Tie (8:1)
                    {tieBet > 0 && <span className="ml-2">({formatCurrency(tieBet)})</span>}
                  </Button>
                </div>

                {/* Game Info */}
                <div className="pt-4 border-t border-[#FFD700]/10 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Min Bet</span>
                    <span className="text-white font-semibold">₹100</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Max Bet</span>
                    <span className="text-white font-semibold">₹100,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">House Edge</span>
                    <span className="text-white font-semibold">1.06% - 1.24%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How to Play */}
            <Card className="bg-[#1a1f35]/60 border-[#FFD700]/10 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#FFD700]" />
                  How to Play
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-400 space-y-2">
                <p>1. Place bets on Player, Banker, or Tie</p>
                <p>2. Cards are dealt to both sides</p>
                <p>3. Closest to 9 wins</p>
                <p>4. Player pays 1:1, Banker 0.95:1, Tie 8:1</p>
                <p>5. Natural 8 or 9 wins immediately</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
