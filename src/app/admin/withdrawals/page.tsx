'use client';

/**
 * Admin Withdrawals Management Page
 *
 * Features:
 * - View pending withdrawal requests
 * - Approve/Reject withdrawals
 * - Filter by status, method, amount
 * - View user details and history
 * - Bulk actions
 * - Transaction notes
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Transaction, PaymentMethod, formatCurrency } from '@/lib/mock-data';
import {
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  Eye,
  AlertCircle,
  TrendingDown,
  User,
  Calendar,
} from 'lucide-react';
import { toast } from 'sonner';

interface WithdrawalRequest extends Transaction {
  userName: string;
  userEmail: string;
  accountDetails: string;
}

const mockWithdrawals: WithdrawalRequest[] = [
  {
    id: 'wd-001',
    userId: 'user-001',
    userName: 'Rajesh Kumar',
    userEmail: 'rajesh.kumar@gmail.com',
    type: 'withdrawal',
    amount: 5000,
    status: 'pending',
    method: 'upi',
    timestamp: '2025-01-26T10:30:00Z',
    description: 'UPI Withdrawal',
    reference: 'rajesh@paytm',
    accountDetails: 'rajesh@paytm',
  },
  {
    id: 'wd-002',
    userId: 'user-003',
    userName: 'Amit Patel',
    userEmail: 'amit.patel@gmail.com',
    type: 'withdrawal',
    amount: 15000,
    status: 'pending',
    method: 'bank',
    timestamp: '2025-01-26T09:15:00Z',
    description: 'Bank Transfer Withdrawal',
    reference: 'HDFC Bank - ****1234',
    accountDetails: 'HDFC Bank - Account ending in 1234',
  },
  {
    id: 'wd-003',
    userId: 'user-005',
    userName: 'Neha Singh',
    userEmail: 'neha.singh@gmail.com',
    type: 'withdrawal',
    amount: 3500,
    status: 'pending',
    method: 'paytm',
    timestamp: '2025-01-26T08:45:00Z',
    description: 'Paytm Withdrawal',
    reference: '+91 98765 33333',
    accountDetails: 'Paytm: +91 98765 33333',
  },
  {
    id: 'wd-004',
    userId: 'user-002',
    userName: 'Priya Sharma',
    userEmail: 'priya.sharma@gmail.com',
    type: 'withdrawal',
    amount: 25000,
    status: 'completed',
    method: 'bank',
    timestamp: '2025-01-25T16:20:00Z',
    description: 'Bank Transfer Withdrawal',
    reference: 'ICICI Bank - ****5678',
    accountDetails: 'ICICI Bank - Account ending in 5678',
  },
  {
    id: 'wd-005',
    userId: 'user-004',
    userName: 'Sanjay Verma',
    userEmail: 'sanjay.verma@gmail.com',
    type: 'withdrawal',
    amount: 1200,
    status: 'failed',
    method: 'upi',
    timestamp: '2025-01-25T14:10:00Z',
    description: 'UPI Withdrawal - Failed due to insufficient verification',
    reference: 'sanjay@oksbi',
    accountDetails: 'sanjay@oksbi',
  },
];

export default function WithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(mockWithdrawals);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed' | 'failed'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<WithdrawalRequest | null>(null);

  const filteredWithdrawals = withdrawals.filter((w) => {
    const matchesStatus = statusFilter === 'all' || w.status === statusFilter;
    const matchesSearch =
      w.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleApprove = (id: string) => {
    setWithdrawals((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: 'completed' as const } : w))
    );
    toast.success('Withdrawal approved successfully');
    setSelectedWithdrawal(null);
  };

  const handleReject = (id: string) => {
    setWithdrawals((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: 'failed' as const } : w))
    );
    toast.error('Withdrawal rejected');
    setSelectedWithdrawal(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'failed':
        return 'bg-red-500/20 text-red-500 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
  };

  const getMethodIcon = (method?: PaymentMethod) => {
    switch (method) {
      case 'upi':
        return '📱';
      case 'bank':
        return '🏦';
      case 'paytm':
        return '💳';
      case 'crypto':
        return '₿';
      default:
        return '💰';
    }
  };

  const pendingCount = withdrawals.filter((w) => w.status === 'pending').length;
  const pendingAmount = withdrawals
    .filter((w) => w.status === 'pending')
    .reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <DollarSign className="w-10 h-10 text-[#FFD700]" />
            Withdrawal Management
          </h1>
          <p className="text-gray-400">Review and approve withdrawal requests</p>
        </div>
        {pendingCount > 0 && (
          <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30 text-lg px-4 py-2">
            <AlertCircle className="w-5 h-5 mr-2" />
            {pendingCount} Pending
          </Badge>
        )}
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/5 border-yellow-500/30 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Pending Requests</p>
                <p className="text-3xl font-bold text-yellow-500">{pendingCount}</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/5 border-yellow-500/30 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Pending Amount</p>
                <p className="text-2xl font-bold text-yellow-500">{formatCurrency(pendingAmount)}</p>
              </div>
              <TrendingDown className="w-10 h-10 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Completed Today</p>
                <p className="text-3xl font-bold text-green-500">
                  {withdrawals.filter((w) => w.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Failed Today</p>
                <p className="text-3xl font-bold text-red-500">
                  {withdrawals.filter((w) => w.status === 'failed').length}
                </p>
              </div>
              <XCircle className="w-10 h-10 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by user, email, or transaction ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#0a0e1a] border-[#FFD700]/30 text-white"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-4 py-2 bg-[#0a0e1a] border border-[#FFD700]/30 rounded-md text-white"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending Only</option>
              <option value="completed">Completed Only</option>
              <option value="failed">Failed Only</option>
            </select>

            <Button variant="outline" className="border-[#FFD700]/30">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Withdrawals List */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-white">
            Withdrawal Requests ({filteredWithdrawals.length})
          </CardTitle>
          <CardDescription>
            {statusFilter !== 'all' && `Showing ${statusFilter} requests`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredWithdrawals.map((withdrawal) => (
              <div
                key={withdrawal.id}
                className={`bg-[#0a0e1a]/50 rounded-lg p-4 border transition-all ${
                  withdrawal.status === 'pending'
                    ? 'border-yellow-500/30 hover:border-yellow-500/50'
                    : 'border-[#FFD700]/10 hover:border-[#FFD700]/30'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{getMethodIcon(withdrawal.method)}</span>
                      <div>
                        <h3 className="text-lg font-bold text-white">{withdrawal.userName}</h3>
                        <p className="text-sm text-gray-400">{withdrawal.userEmail}</p>
                      </div>
                      <Badge variant="secondary" className={getStatusColor(withdrawal.status)}>
                        {withdrawal.status}
                      </Badge>
                      {withdrawal.status === 'pending' && (
                        <Badge variant="secondary" className="bg-red-500/20 text-red-500 animate-pulse">
                          Action Required
                        </Badge>
                      )}
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mt-3">
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Amount</div>
                        <div className="text-[#FFD700] font-bold text-xl">
                          {formatCurrency(withdrawal.amount)}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Method</div>
                        <div className="text-white font-semibold capitalize">{withdrawal.method}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Account Details</div>
                        <div className="text-white text-sm">{withdrawal.accountDetails}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Requested
                        </div>
                        <div className="text-white text-sm">
                          {new Date(withdrawal.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="text-gray-400 text-sm mb-1">Transaction ID</div>
                      <div className="text-gray-500 text-sm font-mono">{withdrawal.id}</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedWithdrawal(withdrawal)}
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                    {withdrawal.status === 'pending' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleApprove(withdrawal.id)}
                          className="border-green-500/30 hover:bg-green-500/10 text-green-500"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Approve
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReject(withdrawal.id)}
                          className="border-red-500/30 hover:bg-red-500/10 text-red-500"
                        >
                          <XCircle className="w-3 h-3 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detail Modal */}
      {selectedWithdrawal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-[#1a1f35] border-[#FFD700]/30 max-w-2xl w-full">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <User className="w-5 h-5" />
                Withdrawal Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-gray-400 text-sm mb-1">User Name</div>
                  <div className="text-white font-semibold">{selectedWithdrawal.userName}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Email</div>
                  <div className="text-white">{selectedWithdrawal.userEmail}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Amount</div>
                  <div className="text-[#FFD700] font-bold text-2xl">
                    {formatCurrency(selectedWithdrawal.amount)}
                  </div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Status</div>
                  <Badge variant="secondary" className={getStatusColor(selectedWithdrawal.status)}>
                    {selectedWithdrawal.status}
                  </Badge>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Method</div>
                  <div className="text-white capitalize">{selectedWithdrawal.method}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Reference</div>
                  <div className="text-white">{selectedWithdrawal.reference}</div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                {selectedWithdrawal.status === 'pending' && (
                  <>
                    <Button
                      onClick={() => handleApprove(selectedWithdrawal.id)}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Withdrawal
                    </Button>
                    <Button
                      onClick={() => handleReject(selectedWithdrawal.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject Withdrawal
                    </Button>
                  </>
                )}
                <Button
                  variant="outline"
                  onClick={() => setSelectedWithdrawal(null)}
                  className="border-[#FFD700]/30"
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
