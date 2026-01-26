'use client';

/**
 * Admin Transactions Page
 *
 * Features:
 * - View all transactions (deposits, withdrawals, bets, wins)
 * - Filter by type, status, date range
 * - Export transaction history
 * - Search by user or transaction ID
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Transaction, TransactionType, formatCurrency } from '@/lib/mock-data';
import {
  FileText,
  Search,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  User,
} from 'lucide-react';

const mockTransactions: (Transaction & { userName: string })[] = [
  {
    id: 'txn-001',
    userId: 'user-001',
    userName: 'Rajesh Kumar',
    type: 'deposit',
    amount: 5000,
    status: 'completed',
    method: 'upi',
    timestamp: '2025-01-26T10:30:00Z',
    description: 'UPI Deposit',
  },
  {
    id: 'txn-002',
    userId: 'user-002',
    userName: 'Priya Sharma',
    type: 'bet',
    amount: 500,
    status: 'completed',
    timestamp: '2025-01-26T10:25:00Z',
    description: 'Aviator Game Bet',
  },
  {
    id: 'txn-003',
    userId: 'user-002',
    userName: 'Priya Sharma',
    type: 'win',
    amount: 1250,
    status: 'completed',
    timestamp: '2025-01-26T10:26:00Z',
    description: 'Aviator Game Win (2.5x)',
  },
  {
    id: 'txn-004',
    userId: 'user-003',
    userName: 'Amit Patel',
    type: 'withdrawal',
    amount: 3000,
    status: 'pending',
    method: 'bank',
    timestamp: '2025-01-26T09:15:00Z',
    description: 'Bank Transfer Withdrawal',
  },
  {
    id: 'txn-005',
    userId: 'user-001',
    userName: 'Rajesh Kumar',
    type: 'bet',
    amount: 1000,
    status: 'completed',
    timestamp: '2025-01-26T09:10:00Z',
    description: 'Wingo Game Bet',
  },
];

export default function TransactionsPage() {
  const [transactions] = useState(mockTransactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch =
      txn.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || txn.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getTypeColor = (type: TransactionType) => {
    switch (type) {
      case 'deposit':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'withdrawal':
        return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
      case 'bet':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'win':
        return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
      case 'bonus':
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'commission':
        return 'bg-cyan-500/20 text-cyan-500 border-cyan-500/30';
      default:
        return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: TransactionType) => {
    switch (type) {
      case 'deposit':
      case 'win':
      case 'bonus':
      case 'commission':
        return <TrendingUp className="w-4 h-4" />;
      case 'withdrawal':
      case 'bet':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <DollarSign className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <FileText className="w-10 h-10 text-[#FFD700]" />
            All Transactions
          </h1>
          <p className="text-gray-400">Complete transaction history</p>
        </div>
        <Button className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700] text-black font-semibold">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-5 gap-6">
        {(['deposit', 'withdrawal', 'bet', 'win', 'bonus'] as TransactionType[]).map((type) => {
          const typeTransactions = transactions.filter((t) => t.type === type);
          const total = typeTransactions.reduce((sum, t) => sum + t.amount, 0);
          return (
            <Card key={type} className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-sm capitalize">{type}s</span>
                  {getTypeIcon(type)}
                </div>
                <div className="text-2xl font-bold text-white">{formatCurrency(total)}</div>
                <div className="text-xs text-gray-500 mt-1">{typeTransactions.length} transactions</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by user or transaction ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#0a0e1a] border-[#FFD700]/30 text-white"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="px-4 py-2 bg-[#0a0e1a] border border-[#FFD700]/30 rounded-md text-white"
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposits</option>
              <option value="withdrawal">Withdrawals</option>
              <option value="bet">Bets</option>
              <option value="win">Wins</option>
              <option value="bonus">Bonuses</option>
              <option value="commission">Commissions</option>
            </select>

            <Button variant="outline" className="border-[#FFD700]/30">
              <Filter className="w-4 h-4 mr-2" />
              Date Range
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions List */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-white">Transactions ({filteredTransactions.length})</CardTitle>
          <CardDescription>
            {typeFilter !== 'all' && `Showing ${typeFilter} transactions only`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTransactions.map((txn) => (
              <div
                key={txn.id}
                className="bg-[#0a0e1a]/50 rounded-lg p-4 border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`p-3 rounded-lg ${getTypeColor(txn.type).replace('text-', 'bg-').replace('/20', '/10')}`}>
                      {getTypeIcon(txn.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold">{txn.description}</h3>
                        <Badge variant="secondary" className={getTypeColor(txn.type)}>
                          {txn.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {txn.userName}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(txn.timestamp).toLocaleString()}
                        </div>
                        <div className="font-mono text-xs">{txn.id}</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-2xl font-bold ${
                        ['deposit', 'win', 'bonus', 'commission'].includes(txn.type)
                          ? 'text-green-500'
                          : 'text-orange-500'
                      }`}
                    >
                      {['deposit', 'win', 'bonus', 'commission'].includes(txn.type) ? '+' : '-'}
                      {formatCurrency(txn.amount)}
                    </div>
                    <Badge
                      variant="secondary"
                      className={
                        txn.status === 'completed'
                          ? 'bg-green-500/20 text-green-500'
                          : txn.status === 'pending'
                          ? 'bg-yellow-500/20 text-yellow-500'
                          : 'bg-red-500/20 text-red-500'
                      }
                    >
                      {txn.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
