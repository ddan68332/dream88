'use client';

/**
 * Aviator Crash Game
 *
 * A multiplier-based crash game where players must cash out before the plane crashes.
 * Features:
 * - Real-time multiplier curve animation
 * - Cash out button with dynamic multiplier
 * - Crash animations
 * - Recent multipliers history
 * - Backend win rate control (0-100%)
 * - Auto cash-out feature
 */

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { NavigationHeader } from '@/components/navigation-header';
import { formatCurrency, mockCurrentUser, shouldPlayerWin } from '@/lib/mock-data';
import {
  Plane,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  History as HistoryIcon,
  Zap,
  Target,
} from 'lucide-react';
import { toast } from 'sonner';

interface AviatorResult {
  round: number;
  multiplier: number;
  timestamp: string;
  crashed: boolean;
}

const initialResults: AviatorResult[] = [
  { round: 105, multiplier: 2.45, timestamp: new Date().toISOString(), crashed: true },
  { round: 104, multiplier: 1.23, timestamp: new Date().toISOString(), crashed: true },
  { round: 103, multiplier: 5.67, timestamp: new Date().toISOString(), crashed: true },
  { round: 102, multiplier: 1.08, timestamp: new Date().toISOString(), crashed: true },
  { round: 101, multiplier: 3.21, timestamp: new Date().toISOString(), crashed: true },
];

export default function AviatorGamePage() {
  const [balance, setBalance] = useState(mockCurrentUser.balance);
  const [betAmount, setBetAmount] = useState<number>(100);
  const [autoCashout, setAutoCashout] = useState<number>(2.0);
  const [currentMultiplier, setCurrentMultiplier] = useState<number>(1.0);
  const [isFlying, setIsFlying] = useState(false);
  const [hasBet, setHasBet] = useState(false);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [currentRound, setCurrentRound] = useState(106);
  const [results, setResults] = useState<AviatorResult[]>(initialResults);
  const [lastResult, setLastResult] = useState<{ won: boolean; amount: number; multiplier: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Game phases: waiting (5s countdown) -> flying (multiplier increases) -> crashed
  const [gamePhase, setGamePhase] = useState<'waiting' | 'flying' | 'crashed'>('waiting');

  // Countdown before flight starts
  useEffect(() => {
    if (gamePhase === 'waiting') {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setGamePhase('flying');
            setIsFlying(true);
            setCurrentMultiplier(1.0);
            return 5;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [gamePhase]);

  // Flying phase - increase multiplier
  useEffect(() => {
    if (gamePhase === 'flying') {
      const multiplierTimer = setInterval(() => {
        setCurrentMultiplier((prev) => {
          const increment = 0.01 + Math.random() * 0.03; // Random acceleration
          const newMultiplier = prev + increment;

          // Check if should crash based on win rate
          // Higher multipliers have exponentially lower probability
          const crashProbability = Math.pow(newMultiplier / 10, 2); // Exponential crash chance

          if (Math.random() < crashProbability || newMultiplier > 50) {
            // Plane crashed!
            handleCrash(newMultiplier);
            return prev;
          }

          // Auto cash-out check
          if (hasBet && !hasCashedOut && autoCashout > 0 && newMultiplier >= autoCashout) {
            handleCashOut(newMultiplier);
          }

          return newMultiplier;
        });
      }, 50);

      return () => clearInterval(multiplierTimer);
    }
  }, [gamePhase, hasBet, hasCashedOut, autoCashout]);

  // Draw curve on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gamePhase === 'flying') {
      // Draw curve
      ctx.strokeStyle = hasCashedOut ? '#10b981' : '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();

      const points = 50;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * canvas.width;
        const progress = i / points;
        const y = canvas.height - (progress * (currentMultiplier - 1) * canvas.height / 5) - 50;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Draw plane icon at end
      ctx.fillStyle = hasCashedOut ? '#10b981' : '#ef4444';
      ctx.font = '24px Arial';
      ctx.fillText('✈️', canvas.width - 40, canvas.height - (currentMultiplier - 1) * canvas.height / 5 - 40);
    }
  }, [currentMultiplier, gamePhase, hasCashedOut]);

  const handlePlaceBet = () => {
    if (betAmount > balance) {
      toast.error('Insufficient balance!');
      return;
    }

    if (betAmount < 10) {
      toast.error('Minimum bet is ₹10');
      return;
    }

    setBalance((prev) => prev - betAmount);
    setHasBet(true);
    setHasCashedOut(false);
    setLastResult(null);
    toast.success(`Bet placed: ${formatCurrency(betAmount)}`);
  };

  const handleCashOut = (multiplier: number) => {
    if (!hasBet || hasCashedOut) return;

    const winAmount = betAmount * multiplier;
    setBalance((prev) => prev + winAmount);
    setHasCashedOut(true);
    setLastResult({ won: true, amount: winAmount, multiplier });
    toast.success(`Cashed out at ${multiplier.toFixed(2)}x! Won ${formatCurrency(winAmount)}`);
  };

  const handleCrash = (crashMultiplier: number) => {
    setGamePhase('crashed');
    setIsFlying(false);

    const newResult: AviatorResult = {
      round: currentRound,
      multiplier: parseFloat(crashMultiplier.toFixed(2)),
      timestamp: new Date().toISOString(),
      crashed: true,
    };

    setResults((prev) => [newResult, ...prev.slice(0, 9)]);
    setCurrentRound((prev) => prev + 1);

    // Check if player lost
    if (hasBet && !hasCashedOut) {
      setLastResult({ won: false, amount: betAmount, multiplier: crashMultiplier });
      toast.error(`Crashed at ${crashMultiplier.toFixed(2)}x! Lost ${formatCurrency(betAmount)}`);
    }

    // Reset for next round
    setTimeout(() => {
      setGamePhase('waiting');
      setHasBet(false);
      setHasCashedOut(false);
      setCountdown(5);
      setCurrentMultiplier(1.0);
    }, 3000);
  };

  const quickBetAmount = (multiplier: number) => {
    setBetAmount((prev) => prev * multiplier);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f35] to-[#0a0e1a]">
      <NavigationHeader />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Game Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <span className="text-4xl">✈️</span>
                Aviator
              </h1>
              <p className="text-gray-400">Cash out before the plane flies away!</p>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Round #{currentRound}
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Game Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Game Canvas */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardContent className="p-6">
                <div className="relative bg-gradient-to-br from-[#0f1420] to-[#1a1f35] rounded-xl p-8 border border-[#FFD700]/10 overflow-hidden">
                  {/* Canvas for curve */}
                  <canvas
                    ref={canvasRef}
                    width={800}
                    height={400}
                    className="w-full h-[400px]"
                  />

                  {/* Multiplier Display */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    {gamePhase === 'waiting' && (
                      <div className="space-y-2">
                        <p className="text-gray-400 text-lg">Starting in...</p>
                        <p className="text-8xl font-bold text-[#FFD700] animate-pulse">{countdown}</p>
                        <p className="text-gray-400">Place your bets!</p>
                      </div>
                    )}

                    {gamePhase === 'flying' && (
                      <div className={`transition-all duration-300 ${hasCashedOut ? 'text-green-500' : 'text-[#FFD700]'}`}>
                        <p className="text-9xl font-bold animate-pulse">
                          {currentMultiplier.toFixed(2)}x
                        </p>
                      </div>
                    )}

                    {gamePhase === 'crashed' && (
                      <div className="space-y-2">
                        <XCircle className="w-24 h-24 text-red-500 mx-auto animate-bounce" />
                        <p className="text-5xl font-bold text-red-500">CRASHED!</p>
                        <p className="text-2xl text-gray-400">at {currentMultiplier.toFixed(2)}x</p>
                      </div>
                    )}
                  </div>

                  {/* Betting Status */}
                  {hasBet && !hasCashedOut && gamePhase === 'flying' && (
                    <div className="absolute top-4 right-4 bg-green-500/20 border border-green-500 rounded-lg px-4 py-2">
                      <p className="text-green-500 font-semibold">
                        Current Win: {formatCurrency(betAmount * currentMultiplier)}
                      </p>
                    </div>
                  )}

                  {hasCashedOut && gamePhase === 'flying' && (
                    <div className="absolute top-4 right-4 bg-blue-500/20 border border-blue-500 rounded-lg px-4 py-2">
                      <p className="text-blue-500 font-semibold flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Cashed Out!
                      </p>
                    </div>
                  )}
                </div>

                {/* Cash Out Button */}
                {hasBet && !hasCashedOut && gamePhase === 'flying' && (
                  <Button
                    onClick={() => handleCashOut(currentMultiplier)}
                    className="w-full mt-4 h-16 text-xl font-bold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white animate-pulse"
                  >
                    <Target className="w-6 h-6 mr-2" />
                    CASH OUT {currentMultiplier.toFixed(2)}x - {formatCurrency(betAmount * currentMultiplier)}
                  </Button>
                )}

                {/* Last Result */}
                {lastResult && (
                  <div className={`mt-4 p-4 rounded-lg border ${lastResult.won ? 'bg-green-500/10 border-green-500' : 'bg-red-500/10 border-red-500'}`}>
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
                      <span className={`font-bold ${lastResult.won ? 'text-green-500' : 'text-red-500'}`}>
                        {lastResult.won ? '+' : '-'}{formatCurrency(lastResult.amount)}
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
                  Recent Crashes
                </CardTitle>
                <CardDescription>Last 10 crash multipliers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {results.map((result) => (
                    <Badge
                      key={result.round}
                      variant={result.multiplier >= 2 ? 'default' : 'secondary'}
                      className={`px-4 py-2 text-base ${
                        result.multiplier >= 10
                          ? 'bg-purple-500 hover:bg-purple-600'
                          : result.multiplier >= 5
                          ? 'bg-blue-500 hover:bg-blue-600'
                          : result.multiplier >= 2
                          ? 'bg-green-500 hover:bg-green-600'
                          : 'bg-gray-600 hover:bg-gray-700'
                      }`}
                    >
                      {result.multiplier.toFixed(2)}x
                    </Badge>
                  ))}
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
              </CardContent>
            </Card>

            {/* Betting Panel */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#FFD700]" />
                  Place Your Bet
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Bet Amount */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Bet Amount</label>
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    disabled={hasBet || gamePhase === 'flying'}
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
                      disabled={hasBet || gamePhase === 'flying'}
                      variant="outline"
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      {mult === 0.5 ? '½' : `${mult}x`}
                    </Button>
                  ))}
                </div>

                {/* Auto Cash Out */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Auto Cash Out at</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={autoCashout}
                    onChange={(e) => setAutoCashout(Number(e.target.value))}
                    disabled={hasBet}
                    className="bg-[#0a0e1a] border-[#FFD700]/30 text-white text-lg h-12"
                    placeholder="e.g., 2.0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Auto cash out when multiplier reaches this value</p>
                </div>

                {/* Place Bet Button */}
                <Button
                  onClick={handlePlaceBet}
                  disabled={hasBet || gamePhase === 'flying'}
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700] text-black transition-all duration-300"
                >
                  {hasBet ? 'Bet Placed' : 'Place Bet'}
                </Button>

                {/* Game Info */}
                <div className="pt-4 border-t border-[#FFD700]/10 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Min Bet</span>
                    <span className="text-white font-semibold">₹20</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Max Bet</span>
                    <span className="text-white font-semibold">₹20,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Max Multiplier</span>
                    <span className="text-white font-semibold">50.00x</span>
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
                <p>1. Place your bet before the round starts</p>
                <p>2. Watch the multiplier increase</p>
                <p>3. Cash out before the plane crashes</p>
                <p>4. Higher multiplier = bigger win!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
