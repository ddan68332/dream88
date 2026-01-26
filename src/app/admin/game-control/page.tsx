'use client';

/**
 * Admin Game Control Panel
 *
 * Comprehensive control panel for managing game win rates and settings.
 * Features:
 * - Win rate control slider (0-100%) for each game
 * - Game activation toggle (enable/disable games)
 * - Real-time statistics for each game
 * - Adjustment history log
 * - Visual indicators for win rate levels
 * - Bulk control options
 */

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { NavigationHeader } from '@/components/navigation-header';
import {
  mockGameControls,
  GameControlSettings,
  GameType,
  formatCurrency,
  getGameIcon,
  mockAdminDashboardData,
} from '@/lib/mock-data';
import {
  Settings,
  TrendingUp,
  TrendingDown,
  Activity,
  Save,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  Shield,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';

interface AdjustmentHistory {
  id: string;
  gameType: GameType;
  oldRate: number;
  newRate: number;
  timestamp: string;
  admin: string;
}

const initialHistory: AdjustmentHistory[] = [
  {
    id: 'adj-001',
    gameType: 'aviator',
    oldRate: 50,
    newRate: 45,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    admin: 'admin',
  },
  {
    id: 'adj-002',
    gameType: 'plinko',
    oldRate: 45,
    newRate: 48,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    admin: 'admin',
  },
  {
    id: 'adj-003',
    gameType: 'baccarat',
    oldRate: 50,
    newRate: 49,
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    admin: 'admin',
  },
];

export default function GameControlPage() {
  const [gameControls, setGameControls] = useState<GameControlSettings[]>(mockGameControls);
  const [history, setHistory] = useState<AdjustmentHistory[]>(initialHistory);
  const [hasChanges, setHasChanges] = useState(false);

  const handleWinRateChange = (gameType: GameType, newRate: number) => {
    setGameControls((prev) =>
      prev.map((control) =>
        control.gameType === gameType ? { ...control, winRate: newRate } : control
      )
    );
    setHasChanges(true);
  };

  const handleActiveToggle = (gameType: GameType) => {
    setGameControls((prev) =>
      prev.map((control) =>
        control.gameType === gameType ? { ...control, isActive: !control.isActive } : control
      )
    );
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    // In real app, this would make an API call
    gameControls.forEach((control) => {
      const original = mockGameControls.find((c) => c.gameType === control.gameType);
      if (original && original.winRate !== control.winRate) {
        const newHistoryItem: AdjustmentHistory = {
          id: `adj-${Date.now()}-${control.gameType}`,
          gameType: control.gameType,
          oldRate: original.winRate,
          newRate: control.winRate,
          timestamp: new Date().toISOString(),
          admin: 'admin',
        };
        setHistory((prev) => [newHistoryItem, ...prev.slice(0, 9)]);
      }
    });

    setHasChanges(false);
    toast.success('Game control settings saved successfully!');
  };

  const handleReset = () => {
    setGameControls(mockGameControls);
    setHasChanges(false);
    toast.info('Changes reset to original values');
  };

  const handlePresetWinRate = (rate: number) => {
    setGameControls((prev) =>
      prev.map((control) => ({ ...control, winRate: rate }))
    );
    setHasChanges(true);
    toast.info(`All games set to ${rate}% win rate`);
  };

  const getWinRateColor = (rate: number) => {
    if (rate >= 50) return 'text-green-500';
    if (rate >= 40) return 'text-yellow-500';
    if (rate >= 30) return 'text-orange-500';
    return 'text-red-500';
  };

  const getWinRateBgColor = (rate: number) => {
    if (rate >= 50) return 'bg-green-500';
    if (rate >= 40) return 'bg-yellow-500';
    if (rate >= 30) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getGameStats = (gameType: GameType) => {
    const gameRevenue = mockAdminDashboardData.gameRevenue.find((g) => g.game === gameType);
    return gameRevenue || { revenue: 0, bets: 0 };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f35] to-[#0a0e1a]">
      <NavigationHeader />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Settings className="w-10 h-10 text-[#FFD700]" />
                Game Control Panel
              </h1>
              <p className="text-gray-400">Manage game win rates and settings</p>
            </div>
            <div className="flex gap-3">
              {hasChanges && (
                <>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  <Button
                    onClick={handleSaveChanges}
                    className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700] text-black font-semibold"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Quick Presets */}
          <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <span className="text-gray-400 text-sm font-medium">Quick Presets:</span>
                <div className="flex gap-2">
                  {[25, 33, 40, 45, 50].map((rate) => (
                    <Button
                      key={rate}
                      onClick={() => handlePresetWinRate(rate)}
                      variant="outline"
                      size="sm"
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      {rate}%
                    </Button>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-2 text-sm text-gray-400">
                  <Shield className="w-4 h-4" />
                  <span>All changes are logged</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Game Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Game Control Cards */}
            {gameControls.map((control) => {
              const stats = getGameStats(control.gameType);
              return (
                <Card
                  key={control.gameType}
                  className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur hover:border-[#FFD700]/40 transition-all"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{getGameIcon(control.gameType)}</span>
                        <div>
                          <CardTitle className="text-white capitalize">{control.gameType}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Activity className="w-3 h-3" />
                            {stats.bets.toLocaleString()} bets • {formatCurrency(stats.revenue)} revenue
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={control.isActive ? 'default' : 'secondary'}
                          className={control.isActive ? 'bg-green-500' : 'bg-gray-500'}
                        >
                          {control.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        <Switch
                          checked={control.isActive}
                          onCheckedChange={() => handleActiveToggle(control.gameType)}
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Win Rate Display */}
                    <div className="bg-[#0a0e1a]/50 rounded-lg p-4 border border-[#FFD700]/10">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-400 text-sm font-medium">Player Win Rate</span>
                        <span className={`text-3xl font-bold ${getWinRateColor(control.winRate)}`}>
                          {control.winRate}%
                        </span>
                      </div>

                      {/* Win Rate Slider */}
                      <div className="space-y-2">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={control.winRate}
                          onChange={(e) => handleWinRateChange(control.gameType, Number(e.target.value))}
                          disabled={!control.isActive}
                          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                          style={{
                            background: `linear-gradient(to right, #ef4444 0%, #f59e0b ${control.winRate / 2}%, #10b981 ${control.winRate}%, #374151 ${control.winRate}%, #374151 100%)`,
                          }}
                        />

                        <div className="flex justify-between text-xs text-gray-500">
                          <span>0% (House Always Wins)</span>
                          <span>50% (Fair)</span>
                          <span>100% (Player Always Wins)</span>
                        </div>
                      </div>

                      {/* Number Input */}
                      <div className="mt-3 flex items-center gap-2">
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={control.winRate}
                          onChange={(e) =>
                            handleWinRateChange(control.gameType, Math.max(0, Math.min(100, Number(e.target.value))))
                          }
                          disabled={!control.isActive}
                          className="w-24 bg-[#0a0e1a] border-[#FFD700]/30 text-white"
                        />
                        <span className="text-gray-400 text-sm">Precise adjustment</span>
                      </div>
                    </div>

                    {/* House Edge Indicator */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">House Edge:</span>
                      <span className="font-semibold text-white">{100 - control.winRate}%</span>
                    </div>

                    {/* Expected RTP */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Expected RTP:</span>
                      <span className="font-semibold text-white">{control.winRate}%</span>
                    </div>

                    {/* Risk Level Indicator */}
                    <div className="flex items-center gap-2">
                      {control.winRate < 30 ? (
                        <>
                          <AlertTriangle className="w-5 h-5 text-red-500" />
                          <span className="text-red-500 text-sm font-medium">High Risk - Very Low Player Win Rate</span>
                        </>
                      ) : control.winRate > 60 ? (
                        <>
                          <AlertTriangle className="w-5 h-5 text-yellow-500" />
                          <span className="text-yellow-500 text-sm font-medium">
                            Warning - High Player Win Rate (Low House Profit)
                          </span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                          <span className="text-green-500 text-sm font-medium">Balanced - Recommended Range</span>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Right Column - Statistics & History */}
          <div className="space-y-6">
            {/* Overview Stats */}
            <Card className="bg-gradient-to-br from-[#FFD700]/10 to-[#FFA500]/5 border-[#FFD700]/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#FFD700]" />
                  System Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Active Games</span>
                  <span className="text-white font-bold text-lg">
                    {gameControls.filter((g) => g.isActive).length}/{gameControls.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Average Win Rate</span>
                  <span className="text-[#FFD700] font-bold text-lg">
                    {Math.round(
                      gameControls.reduce((sum, g) => sum + g.winRate, 0) / gameControls.length
                    )}
                    %
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Average House Edge</span>
                  <span className="text-green-500 font-bold text-lg">
                    {Math.round(
                      gameControls.reduce((sum, g) => sum + (100 - g.winRate), 0) / gameControls.length
                    )}
                    %
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Adjustment History */}
            <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#FFD700]" />
                  Recent Adjustments
                </CardTitle>
                <CardDescription>Last 10 win rate changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {history.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center py-4">No adjustments yet</p>
                  ) : (
                    history.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#0a0e1a]/50 rounded-lg p-3 border border-[#FFD700]/10 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{getGameIcon(item.gameType)}</span>
                            <span className="text-white font-medium capitalize">{item.gameType}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {new Date(item.timestamp).toLocaleTimeString()}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400">{item.oldRate}%</span>
                            {item.newRate > item.oldRate ? (
                              <TrendingUp className="w-4 h-4 text-green-500" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-red-500" />
                            )}
                            <span className="text-white font-semibold">{item.newRate}%</span>
                          </div>
                          <span className="text-gray-500 text-xs">by {item.admin}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Warning Card */}
            <Card className="bg-red-500/10 border-red-500/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-red-500 text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Important Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-300 space-y-2">
                <p>• Changes affect real money games</p>
                <p>• Win rates below 30% may violate fair gaming regulations</p>
                <p>• All adjustments are logged and auditable</p>
                <p>• Recommended range: 40-50% for balanced gameplay</p>
              </CardContent>
            </Card>

            {/* Best Practices */}
            <Card className="bg-[#1a1f35]/60 border-[#FFD700]/10 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#FFD700]" />
                  Best Practices
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-400 space-y-2">
                <p>• Monitor player retention after adjustments</p>
                <p>• Balance house profit with player satisfaction</p>
                <p>• Test changes in low-traffic periods</p>
                <p>• Keep win rates within regulatory limits</p>
                <p>• Review adjustment history regularly</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
