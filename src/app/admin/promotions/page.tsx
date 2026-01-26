'use client';

/**
 * Admin Promotions Management Page
 *
 * Features:
 * - Create and edit promotional offers
 * - Bonus configuration
 * - Expiry date management
 * - Activation/deactivation toggles
 * - Target user segments
 * - Bonus code generation
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { mockBonuses, BonusType, BonusStatus } from '@/lib/mock-data';
import {
  Gift,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Users,
  DollarSign,
  Tag,
  TrendingUp,
  Save,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

interface Promotion {
  id: string;
  title: string;
  description: string;
  type: BonusType;
  amount: number;
  minDeposit?: number;
  bonusCode?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  claimedCount: number;
  maxClaims?: number;
  targetSegment: 'all' | 'new' | 'vip' | 'inactive';
}

const mockPromotions: Promotion[] = [
  {
    id: 'promo-001',
    title: 'Welcome Bonus',
    description: 'Sign up bonus for new users',
    type: 'signup',
    amount: 500,
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    claimedCount: 1243,
    targetSegment: 'new',
  },
  {
    id: 'promo-002',
    title: 'First Deposit Bonus',
    description: '100% match up to ₹5,000',
    type: 'deposit',
    amount: 5000,
    minDeposit: 500,
    bonusCode: 'FIRST100',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    claimedCount: 856,
    targetSegment: 'new',
  },
  {
    id: 'promo-003',
    title: 'Weekend Cashback',
    description: '10% cashback on losses every weekend',
    type: 'cashback',
    amount: 1000,
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    claimedCount: 2341,
    targetSegment: 'all',
  },
  {
    id: 'promo-004',
    title: 'Daily Login Bonus',
    description: '₹50 daily bonus for logging in',
    type: 'login',
    amount: 50,
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    claimedCount: 5432,
    targetSegment: 'all',
  },
  {
    id: 'promo-005',
    title: 'High Roller Bonus',
    description: 'Exclusive bonus for VIP players',
    type: 'wager',
    amount: 10000,
    minDeposit: 50000,
    bonusCode: 'VIP1000',
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    isActive: false,
    claimedCount: 23,
    maxClaims: 100,
    targetSegment: 'vip',
  },
];

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>(mockPromotions);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleToggleActive = (id: string) => {
    setPromotions((prev) =>
      prev.map((promo) =>
        promo.id === id ? { ...promo, isActive: !promo.isActive } : promo
      )
    );
    toast.success('Promotion status updated');
  };

  const handleDelete = (id: string) => {
    setPromotions((prev) => prev.filter((promo) => promo.id !== id));
    toast.success('Promotion deleted');
  };

  const getTypeColor = (type: BonusType) => {
    switch (type) {
      case 'signup':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'deposit':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'cashback':
        return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
      case 'login':
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'wager':
        return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
      default:
        return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
  };

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'new':
        return 'bg-cyan-500/20 text-cyan-500';
      case 'vip':
        return 'bg-[#FFD700]/20 text-[#FFD700]';
      case 'inactive':
        return 'bg-red-500/20 text-red-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Gift className="w-10 h-10 text-[#FFD700]" />
            Promotions Management
          </h1>
          <p className="text-gray-400">Create and manage bonuses, offers, and campaigns</p>
        </div>
        <Button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700] text-black font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Promotion
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Active Promotions</p>
                <p className="text-3xl font-bold text-white">
                  {promotions.filter((p) => p.isActive).length}
                </p>
              </div>
              <Gift className="w-10 h-10 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Claims</p>
                <p className="text-3xl font-bold text-white">
                  {promotions.reduce((sum, p) => sum + p.claimedCount, 0).toLocaleString()}
                </p>
              </div>
              <Users className="w-10 h-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Value</p>
                <p className="text-3xl font-bold text-[#FFD700]">
                  ₹{(promotions.reduce((sum, p) => sum + p.amount * p.claimedCount, 0) / 1000).toFixed(0)}K
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-[#FFD700]" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Conversion Rate</p>
                <p className="text-3xl font-bold text-green-500">68.4%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <Card className="bg-gradient-to-br from-[#FFD700]/10 to-[#FFA500]/5 border-[#FFD700]/30 backdrop-blur">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Create New Promotion</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Title</label>
                <Input
                  placeholder="e.g., Summer Bonus"
                  className="bg-[#0a0e1a] border-[#FFD700]/30 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Type</label>
                <select className="w-full p-2 bg-[#0a0e1a] border border-[#FFD700]/30 rounded-md text-white">
                  <option value="signup">Signup Bonus</option>
                  <option value="deposit">Deposit Bonus</option>
                  <option value="cashback">Cashback</option>
                  <option value="login">Login Bonus</option>
                  <option value="wager">Wager Bonus</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Amount (₹)</label>
                <Input
                  type="number"
                  placeholder="500"
                  className="bg-[#0a0e1a] border-[#FFD700]/30 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Bonus Code (Optional)</label>
                <Input
                  placeholder="SUMMER2025"
                  className="bg-[#0a0e1a] border-[#FFD700]/30 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Start Date</label>
                <Input
                  type="date"
                  className="bg-[#0a0e1a] border-[#FFD700]/30 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">End Date</label>
                <Input
                  type="date"
                  className="bg-[#0a0e1a] border-[#FFD700]/30 text-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Description</label>
              <textarea
                rows={3}
                placeholder="Describe the promotion details..."
                className="w-full p-3 bg-[#0a0e1a] border border-[#FFD700]/30 rounded-md text-white"
              />
            </div>
            <div className="flex gap-3">
              <Button className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700] text-black font-semibold">
                <Save className="w-4 h-4 mr-2" />
                Create Promotion
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowCreateForm(false)}
                className="border-[#FFD700]/30"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Promotions List */}
      <div className="space-y-4">
        {promotions.map((promo) => (
          <Card
            key={promo.id}
            className="bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur hover:border-[#FFD700]/40 transition-all"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-white">{promo.title}</h3>
                    <Badge variant="secondary" className={getTypeColor(promo.type)}>
                      {promo.type}
                    </Badge>
                    <Badge variant="secondary" className={getSegmentColor(promo.targetSegment)}>
                      {promo.targetSegment}
                    </Badge>
                    {promo.isActive ? (
                      <Badge variant="secondary" className="bg-green-500/20 text-green-500">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-gray-500/20 text-gray-500">
                        Inactive
                      </Badge>
                    )}
                  </div>

                  <p className="text-gray-400 mb-4">{promo.description}</p>

                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-gray-400 text-sm mb-1">Bonus Amount</div>
                      <div className="text-[#FFD700] font-bold text-lg">₹{promo.amount.toLocaleString()}</div>
                    </div>
                    {promo.minDeposit && (
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Min Deposit</div>
                        <div className="text-white font-semibold">₹{promo.minDeposit.toLocaleString()}</div>
                      </div>
                    )}
                    {promo.bonusCode && (
                      <div>
                        <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          Bonus Code
                        </div>
                        <div className="text-white font-mono font-semibold">{promo.bonusCode}</div>
                      </div>
                    )}
                    <div>
                      <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Claims
                      </div>
                      <div className="text-white font-semibold">
                        {promo.claimedCount.toLocaleString()}
                        {promo.maxClaims && ` / ${promo.maxClaims}`}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Duration
                      </div>
                      <div className="text-white text-sm">
                        {new Date(promo.startDate).toLocaleDateString()} - {new Date(promo.endDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={promo.isActive}
                      onCheckedChange={() => handleToggleActive(promo.id)}
                    />
                    <span className="text-sm text-gray-400">{promo.isActive ? 'Active' : 'Inactive'}</span>
                  </div>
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
                    onClick={() => handleDelete(promo.id)}
                    className="border-red-500/30 hover:bg-red-500/10 text-red-500"
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
