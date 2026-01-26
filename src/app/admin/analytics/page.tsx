'use client';

/**
 * Admin Analytics Page
 *
 * Features:
 * - Detailed revenue analytics
 * - User growth charts
 * - Game performance metrics
 * - Retention analysis
 * - Revenue trends
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockAdminDashboardData, formatCurrency } from '@/lib/mock-data';
import {
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  BarChart3,
  PieChart,
  Calendar,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

export default function AnalyticsPage() {
  const { analytics, gameRevenue } = mockAdminDashboardData;

  const growthMetrics = [
    {
      title: 'Revenue Growth',
      value: '+23.5%',
      description: 'vs last month',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-500',
    },
    {
      title: 'User Growth',
      value: '+12.8%',
      description: 'vs last month',
      trend: 'up',
      icon: Users,
      color: 'text-blue-500',
    },
    {
      title: 'Bet Volume',
      value: '+18.2%',
      description: 'vs last month',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-500',
    },
    {
      title: 'Retention Rate',
      value: '68.4%',
      description: '7-day retention',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-[#FFD700]',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <BarChart3 className="w-10 h-10 text-[#FFD700]" />
          Analytics & Reports
        </h1>
        <p className="text-gray-400">Detailed insights into platform performance</p>
      </div>

      {/* Growth Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        {growthMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title} className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-8 h-8 ${metric.color}`} />
                  {metric.trend === 'up' ? (
                    <ArrowUp className="w-5 h-5 text-green-500" />
                  ) : (
                    <ArrowDown className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-sm text-gray-400">{metric.title}</div>
                <div className="text-xs text-gray-500 mt-1">{metric.description}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue by Game */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <PieChart className="w-5 h-5 text-[#FFD700]" />
            Revenue Distribution by Game
          </CardTitle>
          <CardDescription>Total revenue breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {gameRevenue.map((game) => {
              const percentage = (game.revenue / analytics.totalRevenue) * 100;
              return (
                <div key={game.game}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white capitalize font-medium">{game.game}</span>
                    <span className="text-[#FFD700] font-bold">{formatCurrency(game.revenue)}</span>
                  </div>
                  <div className="w-full bg-[#0a0e1a] rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] h-full rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-sm text-gray-400">
                    <span>{game.bets.toLocaleString()} bets</span>
                    <span>{percentage.toFixed(1)}% of total</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#FFD700]" />
              Monthly Trends
            </CardTitle>
            <CardDescription>Last 6 months performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { month: 'January', revenue: 2845000, users: 1240 },
                { month: 'December', revenue: 2456000, users: 1120 },
                { month: 'November', revenue: 2123000, users: 1050 },
                { month: 'October', revenue: 1987000, users: 980 },
                { month: 'September', revenue: 1845000, users: 920 },
                { month: 'August', revenue: 1756000, users: 890 },
              ].map((data) => (
                <div key={data.month} className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg">
                  <div>
                    <div className="text-white font-medium">{data.month}</div>
                    <div className="text-sm text-gray-400">{data.users} active users</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#FFD700] font-bold">{formatCurrency(data.revenue)}</div>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-500 text-xs">
                      <ArrowUp className="w-3 h-3 mr-1" />
                      12.3%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#FFD700]" />
              Key Performance Indicators
            </CardTitle>
            <CardDescription>Important metrics overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Average Bet Size', value: formatCurrency(234), change: '+5.2%' },
                { label: 'Average Session Duration', value: '23 min', change: '+8.7%' },
                { label: 'Daily Active Users', value: '1,234', change: '+12.3%' },
                { label: 'Conversion Rate', value: '18.5%', change: '+2.1%' },
                { label: 'Customer Lifetime Value', value: formatCurrency(12450), change: '+15.8%' },
                { label: 'Churn Rate', value: '3.2%', change: '-1.5%', positive: true },
              ].map((metric) => (
                <div key={metric.label} className="flex items-center justify-between p-3 bg-[#0a0e1a]/50 rounded-lg">
                  <div className="text-gray-400 text-sm">{metric.label}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">{metric.value}</span>
                    <Badge
                      variant="secondary"
                      className={
                        metric.change.startsWith('-')
                          ? metric.positive
                            ? 'bg-green-500/20 text-green-500'
                            : 'bg-red-500/20 text-red-500'
                          : 'bg-green-500/20 text-green-500'
                      }
                    >
                      {metric.change}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
