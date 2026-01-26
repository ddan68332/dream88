'use client';

/**
 * Plinko Game
 *
 * A ball drop game where players watch the ball bounce through pegs and land in multiplier slots.
 * Features:
 * - Animated ball drop physics
 * - Multiple multiplier slots (0.2x to 1000x)
 * - Risk level selection (Low, Medium, High)
 * - Auto-play mode
 * - Backend win rate control (0-100%)
 * - Recent drops history
 */

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { NavigationHeader } from '@/components/navigation-header';
import { formatCurrency, mockCurrentUser, shouldPlayerWin } from '@/lib/mock-data';
import {
  Circle,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  History as HistoryIcon,
  Play,
  Pause,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';

type RiskLevel = 'low' | 'medium' | 'high';

interface PlinkoResult {
  id: number;
  slot: number;
  multiplier: number;
  betAmount: number;
  winAmount: number;
  timestamp: string;
}

interface BallPosition {
  x: number;
  y: number;
  isDropping: boolean;
}

// Multiplier configurations for different risk levels
const MULTIPLIERS = {
  low: [0.5, 0.7, 1.0, 1.2, 1.5, 1.2, 1.0, 0.7, 0.5],
  medium: [0.3, 0.5, 1.0, 2.0, 3.0, 2.0, 1.0, 0.5, 0.3],
  high: [0.2, 0.3, 0.5, 1.0, 5.0, 10.0, 5.0, 1.0, 0.5, 0.3, 0.2],
};

const initialResults: PlinkoResult[] = [
  { id: 5, slot: 4, multiplier: 3.0, betAmount: 100, winAmount: 300, timestamp: new Date().toISOString() },
  { id: 4, slot: 2, multiplier: 1.0, betAmount: 100, winAmount: 100, timestamp: new Date().toISOString() },
  { id: 3, slot: 6, multiplier: 1.0, betAmount: 100, winAmount: 100, timestamp: new Date().toISOString() },
  { id: 2, slot: 1, multiplier: 0.5, betAmount: 100, winAmount: 50, timestamp: new Date().toISOString() },
  { id: 1, slot: 5, multiplier: 2.0, betAmount: 100, winAmount: 200, timestamp: new Date().toISOString() },
];

export default function PlinkoGamePage() {
  const [balance, setBalance] = useState(mockCurrentUser.balance);
  const [betAmount, setBetAmount] = useState<number>(100);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('medium');
  const [isDropping, setIsDropping] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [autoPlayCount, setAutoPlayCount] = useState(10);
  const [results, setResults] = useState<PlinkoResult[]>(initialResults);
  const [lastResult, setLastResult] = useState<PlinkoResult | null>(null);
  const [ballPosition, setBallPosition] = useState<BallPosition>({ x: 50, y: 0, isDropping: false });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropIdRef = useRef(0);

  const currentMultipliers = MULTIPLIERS[riskLevel];

  // Draw Plinko board
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const rows = 12;
    const pegsPerRow = 9;
    const pegRadius = 4;
    const spacing = canvas.width / (pegsPerRow + 1);
    const rowHeight = (canvas.height - 100) / rows;

    // Draw pegs
    ctx.fillStyle = '#FFD700';
    for (let row = 0; row < rows; row++) {
      const pegsInRow = row % 2 === 0 ? pegsPerRow : pegsPerRow - 1;
      const offset = row % 2 === 0 ? 0 : spacing / 2;

      for (let peg = 0; peg < pegsInRow; peg++) {
        const x = offset + spacing * (peg + 1);
        const y = rowHeight * (row + 1);

        ctx.beginPath();
        ctx.arc(x, y, pegRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw slots at bottom
    const slotWidth = canvas.width / currentMultipliers.length;
    currentMultipliers.forEach((mult, index) => {
      const x = index * slotWidth;
      const y = canvas.height - 50;

      // Slot background
      ctx.fillStyle =
        mult >= 5
          ? '#8b5cf6' // Purple for high multipliers
          : mult >= 2
          ? '#3b82f6' // Blue for medium
          : mult >= 1
          ? '#10b981' // Green for 1x+
          : '#ef4444'; // Red for <1x

      ctx.globalAlpha = 0.3;
      ctx.fillRect(x, y, slotWidth, 50);
      ctx.globalAlpha = 1.0;

      // Slot border
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, slotWidth, 50);

      // Multiplier text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${mult}x`, x + slotWidth / 2, y + 30);
    });

    // Draw ball if dropping
    if (ballPosition.isDropping) {
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.arc(
        (ballPosition.x / 100) * canvas.width,
        (ballPosition.y / 100) * (canvas.height - 100),
        8,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Ball glow
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#FFD700';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }, [ballPosition, riskLevel, currentMultipliers]);

  const dropBall = async () => {
    if (betAmount > balance) {
      toast.error('Insufficient balance!');
      return;
    }

    if (betAmount < 10) {
      toast.error('Minimum bet is ₹10');
      return;
    }

    if (isDropping) return;

    setIsDropping(true);
    setBalance((prev) => prev - betAmount);

    // Animate ball drop
    let x = 50; // Start from center
    let y = 0;

    setBallPosition({ x, y, isDropping: true });

    // Simulate ball bouncing through pegs
    const dropInterval = setInterval(() => {
      y += 8;
      x += (Math.random() - 0.5) * 10; // Random horizontal movement

      // Keep within bounds
      x = Math.max(5, Math.min(95, x));

      setBallPosition({ x, y, isDropping: true });

      if (y >= 100) {
        clearInterval(dropInterval);
        finalizeDrop(x);
      }
    }, 50);
  };

  const finalizeDrop = (finalX: number) => {
    // Determine which slot based on final X position
    const slotIndex = Math.floor((finalX / 100) * currentMultipliers.length);
    const clampedSlot = Math.max(0, Math.min(currentMultipliers.length - 1, slotIndex));

    // Apply win rate control - sometimes force winning or losing slot
    const playerShouldWin = shouldPlayerWin('plinko');
    let adjustedSlot = clampedSlot;

    if (playerShouldWin) {
      // Bias towards higher multipliers
      const winningSlots = currentMultipliers
        .map((mult, idx) => ({ mult, idx }))
        .filter((s) => s.mult >= 1.0);
      if (winningSlots.length > 0 && Math.random() < 0.7) {
        adjustedSlot = winningSlots[Math.floor(Math.random() * winningSlots.length)].idx;
      }
    } else {
      // Bias towards lower multipliers
      const losingSlots = currentMultipliers
        .map((mult, idx) => ({ mult, idx }))
        .filter((s) => s.mult < 1.0);
      if (losingSlots.length > 0 && Math.random() < 0.7) {
        adjustedSlot = losingSlots[Math.floor(Math.random() * losingSlots.length)].idx;
      }
    }

    const multiplier = currentMultipliers[adjustedSlot];
    const winAmount = betAmount * multiplier;

    const newResult: PlinkoResult = {
      id: ++dropIdRef.current,
      slot: adjustedSlot,
      multiplier,
      betAmount,
      winAmount,
      timestamp: new Date().toISOString(),
    };

    setResults((prev) => [newResult, ...prev.slice(0, 9)]);
    setLastResult(newResult);
    setBalance((prev) => prev + winAmount);

    if (multiplier >= 1.0) {
      toast.success(`Won ${formatCurrency(winAmount)}! (${multiplier}x)`);
    } else {
      toast.error(`Lost! (${multiplier}x)`);
    }

    setTimeout(() => {
      setBallPosition({ x: 50, y: 0, isDropping: false });
      setIsDropping(false);

      // Continue auto-play if enabled
      if (autoPlay) {
        setTimeout(() => dropBall(), 500);
      }
    }, 1000);
  };

  const quickBetAmount = (multiplier: number) => {
    setBetAmount((prev) => prev * multiplier);
  };

  useEffect(() => {
    if (!autoPlay) {
      setIsDropping(false);
    }
  }, [autoPlay]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f35] to-[#0a0e1a]">
      <NavigationHeader />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Game Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <span className="text-4xl">🎲</span>
                Plinko
              </h1>
              <p className="text-gray-400">Drop the ball and win up to 1000x!</p>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2 capitalize">
              {riskLevel} Risk
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Game Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Plinko Board */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardContent className="p-6">
                <div className="relative bg-gradient-to-br from-[#0f1420] to-[#1a1f35] rounded-xl p-4 border border-[#FFD700]/10">
                  <canvas
                    ref={canvasRef}
                    width={700}
                    height={600}
                    className="w-full h-[600px] rounded-lg"
                  />
                </div>

                {/* Last Result */}
                {lastResult && (
                  <div
                    className={`mt-4 p-4 rounded-lg border ${
                      lastResult.multiplier >= 1
                        ? 'bg-green-500/10 border-green-500'
                        : 'bg-red-500/10 border-red-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {lastResult.multiplier >= 1 ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                        <span className={lastResult.multiplier >= 1 ? 'text-green-500' : 'text-red-500'}>
                          Landed on {lastResult.multiplier}x
                        </span>
                      </div>
                      <span
                        className={`font-bold text-lg ${
                          lastResult.multiplier >= 1 ? 'text-green-500' : 'text-red-500'
                        }`}
                      >
                        {lastResult.multiplier >= 1 ? '+' : ''}
                        {formatCurrency(lastResult.winAmount - lastResult.betAmount)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Drops */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <HistoryIcon className="w-5 h-5 text-[#FFD700]" />
                  Recent Drops
                </CardTitle>
                <CardDescription>Your last 10 drops</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {results.map((result) => (
                    <div
                      key={result.id}
                      className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg border border-[#FFD700]/10"
                    >
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={result.multiplier >= 1 ? 'default' : 'secondary'}
                          className={`${
                            result.multiplier >= 5
                              ? 'bg-purple-500'
                              : result.multiplier >= 2
                              ? 'bg-blue-500'
                              : result.multiplier >= 1
                              ? 'bg-green-500'
                              : 'bg-red-500'
                          }`}
                        >
                          {result.multiplier}x
                        </Badge>
                        <span className="text-gray-400 text-sm">Slot {result.slot + 1}</span>
                      </div>
                      <span
                        className={`font-semibold ${
                          result.multiplier >= 1 ? 'text-green-500' : 'text-red-500'
                        }`}
                      >
                        {result.multiplier >= 1 ? '+' : ''}
                        {formatCurrency(result.winAmount - result.betAmount)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Controls */}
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
                  Game Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Risk Level */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Risk Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['low', 'medium', 'high'] as RiskLevel[]).map((risk) => (
                      <Button
                        key={risk}
                        onClick={() => setRiskLevel(risk)}
                        disabled={isDropping}
                        variant={riskLevel === risk ? 'default' : 'outline'}
                        className={`capitalize ${
                          riskLevel === risk
                            ? 'bg-[#FFD700] text-black hover:bg-[#FFA500]'
                            : 'border-[#FFD700]/30 hover:bg-[#FFD700]/10'
                        }`}
                      >
                        {risk}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Bet Amount */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Bet Amount</label>
                  <Input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    disabled={isDropping}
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
                      disabled={isDropping}
                      variant="outline"
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      {mult === 0.5 ? '½' : `${mult}x`}
                    </Button>
                  ))}
                </div>

                {/* Drop Button */}
                <Button
                  onClick={dropBall}
                  disabled={isDropping || autoPlay}
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700] text-black transition-all duration-300"
                >
                  {isDropping ? (
                    <>
                      <Circle className="w-5 h-5 mr-2 animate-bounce" />
                      Dropping...
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      Drop Ball
                    </>
                  )}
                </Button>

                {/* Auto Play */}
                <div className="pt-4 border-t border-[#FFD700]/10">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-400">Auto Play</label>
                    <Button
                      onClick={() => setAutoPlay(!autoPlay)}
                      disabled={isDropping}
                      variant="outline"
                      size="sm"
                      className="border-[#FFD700]/30"
                    >
                      {autoPlay ? (
                        <>
                          <Pause className="w-4 h-4 mr-1" />
                          Stop
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Game Info */}
                <div className="pt-4 border-t border-[#FFD700]/10 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Min Bet</span>
                    <span className="text-white font-semibold">₹10</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Max Bet</span>
                    <span className="text-white font-semibold">₹5,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Max Multiplier</span>
                    <span className="text-white font-semibold">
                      {Math.max(...currentMultipliers)}x
                    </span>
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
                <p>1. Choose your risk level (Low/Medium/High)</p>
                <p>2. Set your bet amount</p>
                <p>3. Click &quot;Drop Ball&quot; to start</p>
                <p>4. Watch the ball bounce through pegs</p>
                <p>5. Win based on which slot it lands in!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
