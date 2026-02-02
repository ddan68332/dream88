'use client';

/**
 * Admin User Management Page
 *
 * Features:
 * - Search users by username, phone, or email
 * - Filter by role, status, KYC
 * - View user details and stats
 * - Manage user status (active/suspended)
 * - View user betting history
 * - Adjust user balances
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { User } from '@/lib/mock-data';
import {
  Users,
  Search,
  Filter,
  Edit,
  Eye,
  Ban,
  CheckCircle,
  DollarSign,
  TrendingUp,
  Calendar,
  Phone,
  Mail,
} from 'lucide-react';
import { toast } from 'sonner';

const mockUsers: (User & { totalBets: number; totalDeposits: number; status: 'active' | 'suspended' })[] = [
  {
    id: 'user-001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@gmail.com',
    phone: '+91 98765 43210',
    mobile: '9876543210',
    username: 'rajeshk88',
    role: 'user',
    balance: 15420.50,
    isAgent: false,
    vipLevel: 'Gold',
    createdAt: '2024-01-15T10:30:00Z',
    lastLogin: '2025-01-26T08:15:00Z',
    joinedAt: '2024-01-15T10:30:00Z',
    kycStatus: 'not_required',
    totalBets: 125400,
    totalDeposits: 50000,
    status: 'active',
  },
  {
    id: 'user-002',
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    phone: '+91 98765 12345',
    mobile: '9876512345',
    username: 'priyasharma',
    role: 'agent',
    balance: 45680.75,
    isAgent: true,
    vipLevel: 'Platinum',
    agentCode: 'AGENT-PS001',
    createdAt: '2023-11-20T14:20:00Z',
    lastLogin: '2025-01-26T09:00:00Z',
    joinedAt: '2023-11-20T14:20:00Z',
    kycStatus: 'verified',
    totalBets: 345600,
    totalDeposits: 150000,
    status: 'active',
  },
  {
    id: 'user-003',
    name: 'Amit Patel',
    email: 'amit.patel@gmail.com',
    phone: '+91 98765 11111',
    mobile: '9876511111',
    username: 'amitpatel',
    role: 'user',
    balance: 2340.25,
    isAgent: false,
    vipLevel: 'Silver',
    createdAt: '2024-12-01T16:45:00Z',
    lastLogin: '2025-01-25T20:30:00Z',
    joinedAt: '2024-12-01T16:45:00Z',
    kycStatus: 'not_required',
    totalBets: 45600,
    totalDeposits: 20000,
    status: 'active',
  },
  {
    id: 'user-004',
    name: 'Sanjay Verma',
    email: 'sanjay.verma@gmail.com',
    phone: '+91 98765 22222',
    mobile: '9876522222',
    username: 'sanjayverma',
    role: 'user',
    balance: 890.00,
    isAgent: false,
    vipLevel: 'Bronze',
    createdAt: '2024-11-10T11:20:00Z',
    lastLogin: '2025-01-20T15:00:00Z',
    joinedAt: '2024-11-10T11:20:00Z',
    kycStatus: 'not_required',
    totalBets: 12300,
    totalDeposits: 5000,
    status: 'suspended',
  },
  {
    id: 'user-005',
    name: 'Neha Singh',
    email: 'neha.singh@gmail.com',
    phone: '+91 98765 33333',
    mobile: '9876533333',
    username: 'nehasingh',
    role: 'user',
    balance: 8745.50,
    isAgent: false,
    vipLevel: 'Gold',
    createdAt: '2024-10-05T09:10:00Z',
    lastLogin: '2025-01-26T07:45:00Z',
    joinedAt: '2024-10-05T09:10:00Z',
    kycStatus: 'not_required',
    totalBets: 78900,
    totalDeposits: 35000,
    status: 'active',
  },
];

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'user' | 'agent'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm);
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleToggleStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === 'active' ? 'suspended' : 'active' }
          : user
      )
    );
    toast.success('User status updated');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'agent':
        return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
      default:
        return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Users className="w-10 h-10 text-[#FFD700]" />
            User Management
          </h1>
          <p className="text-gray-400">Manage user accounts and permissions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Users</p>
                <p className="text-3xl font-bold text-white">{users.length}</p>
              </div>
              <Users className="w-10 h-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Active Users</p>
                <p className="text-3xl font-bold text-green-500">
                  {users.filter((u) => u.status === 'active').length}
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
                <p className="text-gray-400 text-sm mb-1">Agents</p>
                <p className="text-3xl font-bold text-purple-500">
                  {users.filter((u) => u.isAgent).length}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Suspended</p>
                <p className="text-3xl font-bold text-red-500">
                  {users.filter((u) => u.status === 'suspended').length}
                </p>
              </div>
              <Ban className="w-10 h-10 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#0a0e1a] border-[#FFD700]/30 text-white"
              />
            </div>

            {/* Role Filter */}
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
              className="px-4 py-2 bg-[#0a0e1a] border border-[#FFD700]/30 rounded-md text-white"
            >
              <option value="all">All Roles</option>
              <option value="user">Users Only</option>
              <option value="agent">Agents Only</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-4 py-2 bg-[#0a0e1a] border border-[#FFD700]/30 rounded-md text-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active Only</option>
              <option value="suspended">Suspended Only</option>
            </select>

            <Button variant="outline" className="border-[#FFD700]/30">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-white">Users ({filteredUsers.length})</CardTitle>
          <CardDescription>
            {searchTerm && `Showing results for "${searchTerm}"`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="bg-[#0a0e1a]/50 rounded-lg p-4 border border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-white">{user.name}</h3>
                      <Badge variant="secondary" className={getRoleColor(user.role)}>
                        {user.role}
                      </Badge>
                      {user.status === 'active' ? (
                        <Badge variant="secondary" className="bg-green-500/20 text-green-500">
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-red-500/20 text-red-500">
                          Suspended
                        </Badge>
                      )}
                      {user.isAgent && (
                        <Badge variant="secondary" className="bg-purple-500/20 text-purple-500">
                          Agent: {user.agentCode}
                        </Badge>
                      )}
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mt-3">
                      <div>
                        <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          Email
                        </div>
                        <div className="text-white text-sm">{user.email}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          Phone
                        </div>
                        <div className="text-white text-sm">{user.phone}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          Balance
                        </div>
                        <div className="text-[#FFD700] font-bold">₹{user.balance.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Total Bets
                        </div>
                        <div className="text-white font-semibold">₹{user.totalBets.toLocaleString()}</div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mt-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-3 h-3" />
                        Joined: {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <CheckCircle className="w-3 h-3" />
                        Last Login: {new Date(user.lastLogin).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        Total Deposits: ₹{user.totalDeposits.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#FFD700]/30 hover:bg-[#FFD700]/10"
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleStatus(user.id)}
                      className={
                        user.status === 'active'
                          ? 'border-red-500/30 hover:bg-red-500/10 text-red-500'
                          : 'border-green-500/30 hover:bg-green-500/10 text-green-500'
                      }
                    >
                      {user.status === 'active' ? (
                        <>
                          <Ban className="w-3 h-3 mr-1" />
                          Suspend
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Activate
                        </>
                      )}
                    </Button>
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
