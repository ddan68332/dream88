'use client';

/**
 * Admin Dashboard - Main Overview Page
 *
 * Features:
 * - Real-time analytics cards
 * - Recent activity feeds
 * - Quick action buttons
 * - Revenue charts
 * - Top players leaderboard
 * - System health indicators
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockAdminDashboardData, formatCurrency, getGameIcon } from '@/lib/mock-data';
import {
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  FileText,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { analytics, recentDeposits, recentWithdrawals, topPlayers, gameRevenue } = mockAdminDashboardData;

  const statsCards = [
    {
      title: 'Total Users',
      value: analytics.totalUsers.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Active Users',
      value: analytics.activeUsers.toLocaleString(),
      change: '+8.3%',
      trend: 'up',
      icon: Activity,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(analytics.totalRevenue),
      change: '+23.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-[#FFD700]',
      bgColor: 'bg-[#FFD700]/10',
    },
    {
      title: 'Total Deposits',
      value: formatCurrency(analytics.totalDeposits),
      change: '+15.7%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Total Withdrawals',
      value: formatCurrency(analytics.totalWithdrawals),
      change: '-2.4%',
      trend: 'down',
      icon: TrendingDown,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'Pending Withdrawals',
      value: formatCurrency(analytics.pendingWithdrawals),
      change: '3 requests',
      trend: 'neutral',
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Overview of your gaming platform</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-green-500/20 text-green-500 border-green-500/30">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            System Online
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur hover:border-[#FFD700]/40 transition-all"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="flex items-center gap-1 text-sm">
                  {stat.trend === 'up' && (
                    <>
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                      <span className="text-green-500">{stat.change}</span>
                    </>
                  )}
                  {stat.trend === 'down' && (
                    <>
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                      <span className="text-red-500">{stat.change}</span>
                    </>
                  )}
                  {stat.trend === 'neutral' && <span className="text-gray-400">{stat.change}</span>}
                  <span className="text-gray-500 ml-1">vs last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Deposits */}
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  Recent Deposits
                </CardTitle>
                <CardDescription>Latest deposit transactions</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="border-[#FFD700]/30">
                <Eye className="w-4 h-4 mr-2" />
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDeposits.slice(0, 5).map((deposit) => (
                <div
                  key={deposit.id}
                  className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg border border-[#FFD700]/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">{deposit.description}</div>
                      <div className="text-gray-400 text-xs">
                        {new Date(deposit.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-500 font-bold">{formatCurrency(deposit.amount)}</div>
                    <Badge variant="secondary" className="text-xs mt-1 bg-green-500/20 text-green-500">
                      {deposit.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Withdrawals */}
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-orange-500" />
                  Recent Withdrawals
                </CardTitle>
                <CardDescription>Latest withdrawal requests</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="border-[#FFD700]/30">
                <FileText className="w-4 h-4 mr-2" />
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentWithdrawals.slice(0, 5).map((withdrawal) => (
                <div
                  key={withdrawal.id}
                  className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg border border-[#FFD700]/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">{withdrawal.description}</div>
                      <div className="text-gray-400 text-xs">
                        {new Date(withdrawal.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-orange-500 font-bold">{formatCurrency(withdrawal.amount)}</div>
                    <Badge
                      variant="secondary"
                      className={`text-xs mt-1 ${
                        withdrawal.status === 'pending'
                          ? 'bg-yellow-500/20 text-yellow-500'
                          : withdrawal.status === 'completed'
                          ? 'bg-green-500/20 text-green-500'
                          : 'bg-red-500/20 text-red-500'
                      }`}
                    >
                      {withdrawal.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Players */}
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-[#FFD700]" />
              Top Players
            </CardTitle>
            <CardDescription>Highest betting volume this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPlayers.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg border border-[#FFD700]/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] flex items-center justify-center text-black font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-white font-medium">{player.name}</div>
                      <div className="text-gray-400 text-xs">{formatCurrency(player.totalBets)} total bets</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`font-bold ${player.profit >= 0 ? 'text-green-500' : 'text-red-500'}`}
                    >
                      {player.profit >= 0 ? '+' : ''}
                      {formatCurrency(player.profit)}
                    </div>
                    <div className="text-gray-400 text-xs">{formatCurrency(player.totalWins)} wins</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Game Revenue */}
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-[#FFD700]" />
              Game Revenue
            </CardTitle>
            <CardDescription>Revenue breakdown by game type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {gameRevenue.map((game) => (
                <div
                  key={game.game}
                  className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg border border-[#FFD700]/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{getGameIcon(game.game)}</span>
                    <div>
                      <div className="text-white font-medium capitalize">{game.game}</div>
                      <div className="text-gray-400 text-xs">{game.bets.toLocaleString()} bets</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#FFD700] font-bold">{formatCurrency(game.revenue)}</div>
                    <div className="text-gray-400 text-xs">
                      {((game.revenue / analytics.totalRevenue) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Alerts */}
      <Card className="bg-gradient-to-r from-yellow-500/10 to-orange-500/5 border-yellow-500/30 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-500" />
            System Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-500" />
              <span>3 pending withdrawal requests require approval</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>All games are operational</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-500" />
              <span>Server uptime: 99.9% (last 30 days)</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
