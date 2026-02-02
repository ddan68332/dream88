/**
 * Mock Data for MyDream88 Gaming Platform
 *
 * This file contains comprehensive mock data for all platform features:
 * - User accounts and authentication
 * - Game data and results
 * - Transactions and wallet operations
 * - Bonuses and promotions
 * - Agent referral system
 * - Admin analytics
 */

// ===== TYPES =====

export type UserRole = 'user' | 'agent' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  mobile: string;
  username: string;
  role: UserRole;
  balance: number;
  isAgent: boolean;
  agentCode?: string;
  referredBy?: string;
  referralCode?: string;
  vipLevel: string;
  createdAt: string;
  lastLogin: string;
  joinedAt: string;
  kycStatus: 'not_required' | 'pending' | 'verified';
}

export type GameType = 'wingo' | 'dragon-tiger' | 'baccarat' | 'aviator' | 'plinko' | 'cricket';

export interface Game {
  id: string;
  type: GameType;
  name: string;
  description: string;
  minBet: number;
  maxBet: number;
  icon: string;
  isLive: boolean;
  players: number;
}

export interface GameResult {
  id: string;
  gameType: GameType;
  result: string;
  timestamp: string;
  multiplier?: number;
}

export type TransactionType = 'deposit' | 'withdrawal' | 'bet' | 'win' | 'bonus' | 'commission';
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled';
export type PaymentMethod = 'upi' | 'paytm' | 'bank' | 'crypto';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  method?: PaymentMethod;
  timestamp: string;
  description: string;
  reference?: string;
}

export type BonusType = 'signup' | 'deposit' | 'cashback' | 'login' | 'wager';
export type BonusStatus = 'available' | 'active' | 'claimed' | 'expired';

export interface Bonus {
  id: string;
  type: BonusType;
  title: string;
  description: string;
  amount: number;
  status: BonusStatus;
  expiresAt?: string;
  requirements?: string[];
  wagerRequirement: number;
  expiryDays: number;
  claimedAt?: string;
}

export interface AgentStats {
  totalReferrals: number;
  activeReferrals: number;
  totalCommission: number;
  pendingCommission: number;
  thisMonthCommission: number;
  conversionRate: number;
}

export interface AgentReferral {
  id: string;
  name: string;
  username: string;
  joinedAt: string;
  totalDeposit: number;
  totalBets: number;
  commission: number;
  commissionEarned: number;
  isActive: boolean;
}

export interface AdminAnalytics {
  totalUsers: number;
  activeUsers: number;
  totalDeposits: number;
  totalWithdrawals: number;
  totalBets: number;
  totalRevenue: number;
  pendingWithdrawals: number;
  newUsersToday: number;
}

export interface AdminDashboardData {
  analytics: AdminAnalytics;
  recentDeposits: Transaction[];
  recentWithdrawals: Transaction[];
  topPlayers: {
    id: string;
    name: string;
    totalBets: number;
    totalWins: number;
    profit: number;
  }[];
  gameRevenue: {
    game: GameType;
    revenue: number;
    bets: number;
  }[];
}

// ===== MOCK USERS =====

export const mockCurrentUser: User = {
  id: 'user-001',
  name: 'Rajesh Kumar',
  email: 'rajesh.kumar@gmail.com',
  phone: '+91 98765 43210',
  mobile: '9876543210',
  username: 'rajeshk88',
  role: 'user',
  balance: 15420.50,
  isAgent: true,
  agentCode: 'AGENT-RK001',
  referralCode: 'DREAM88RK',
  vipLevel: 'Gold',
  createdAt: '2024-01-15T10:30:00Z',
  lastLogin: '2025-01-26T08:15:00Z',
  joinedAt: '2024-01-15T10:30:00Z',
  kycStatus: 'not_required',
};

export const mockAgentUser: User = {
  id: 'agent-001',
  name: 'Priya Sharma',
  email: 'priya.agent@gmail.com',
  phone: '+91 98765 12345',
  mobile: '9876512345',
  username: 'priyasharma',
  role: 'agent',
  balance: 45680.75,
  isAgent: true,
  agentCode: 'AGENT-PS001',
  referralCode: 'DREAM88PS',
  vipLevel: 'Platinum',
  createdAt: '2023-11-20T14:20:00Z',
  lastLogin: '2025-01-26T09:00:00Z',
  joinedAt: '2023-11-20T14:20:00Z',
  kycStatus: 'not_required',
};

export const mockAdminUser: User = {
  id: 'admin-001',
  name: 'Admin MyDream88',
  email: 'admin@mydream88.com',
  phone: '+91 99999 99999',
  mobile: '9999999999',
  username: 'admin',
  role: 'admin',
  balance: 0,
  isAgent: false,
  vipLevel: 'Admin',
  createdAt: '2023-01-01T00:00:00Z',
  lastLogin: '2025-01-26T10:00:00Z',
  joinedAt: '2023-01-01T00:00:00Z',
  kycStatus: 'not_required',
};

// ===== GAMES =====

export const mockGames: Game[] = [
  {
    id: 'game-wingo',
    type: 'wingo',
    name: 'Wingo',
    description: 'Color prediction game with 3x multiplier',
    minBet: 10,
    maxBet: 10000,
    icon: '🎯',
    isLive: true,
    players: 1243,
  },
  {
    id: 'game-dragon-tiger',
    type: 'dragon-tiger',
    name: 'Dragon vs Tiger',
    description: 'Classic card comparison game',
    minBet: 50,
    maxBet: 50000,
    icon: '🐉',
    isLive: true,
    players: 856,
  },
  {
    id: 'game-baccarat',
    type: 'baccarat',
    name: 'Baccarat',
    description: 'Premium casino card game',
    minBet: 100,
    maxBet: 100000,
    icon: '🃏',
    isLive: true,
    players: 634,
  },
  {
    id: 'game-aviator',
    type: 'aviator',
    name: 'Aviator',
    description: 'Crash game with infinite multiplier',
    minBet: 20,
    maxBet: 20000,
    icon: '✈️',
    isLive: true,
    players: 2104,
  },
  {
    id: 'game-plinko',
    type: 'plinko',
    name: 'Plinko',
    description: 'Drop the ball and win up to 1000x',
    minBet: 10,
    maxBet: 5000,
    icon: '🎲',
    isLive: true,
    players: 512,
  },
  {
    id: 'game-cricket',
    type: 'cricket',
    name: 'Live Cricket',
    description: 'Real-time cricket match betting',
    minBet: 50,
    maxBet: 100000,
    icon: '🏏',
    isLive: true,
    players: 3421,
  },
];

// ===== GAME RESULTS =====

export const mockGameResults: GameResult[] = [
  { id: 'res-001', gameType: 'wingo', result: 'Green', timestamp: '2025-01-26T10:25:00Z' },
  { id: 'res-002', gameType: 'dragon-tiger', result: 'Dragon', timestamp: '2025-01-26T10:24:00Z' },
  { id: 'res-003', gameType: 'aviator', result: 'Crashed', timestamp: '2025-01-26T10:23:00Z', multiplier: 2.45 },
  { id: 'res-004', gameType: 'wingo', result: 'Red', timestamp: '2025-01-26T10:22:00Z' },
  { id: 'res-005', gameType: 'baccarat', result: 'Banker', timestamp: '2025-01-26T10:21:00Z' },
];

// ===== TRANSACTIONS =====

export const mockTransactions: Transaction[] = [
  {
    id: 'txn-001',
    userId: 'user-001',
    type: 'deposit',
    amount: 5000,
    status: 'completed',
    method: 'upi',
    timestamp: '2025-01-26T08:30:00Z',
    description: 'Deposit via UPI',
    reference: 'UPI-202501260830',
  },
  {
    id: 'txn-002',
    userId: 'user-001',
    type: 'bet',
    amount: -500,
    status: 'completed',
    timestamp: '2025-01-26T09:15:00Z',
    description: 'Wingo bet - Green',
    reference: 'BET-WNG-001',
  },
  {
    id: 'txn-003',
    userId: 'user-001',
    type: 'win',
    amount: 1500,
    status: 'completed',
    timestamp: '2025-01-26T09:16:00Z',
    description: 'Wingo win - 3x multiplier',
    reference: 'WIN-WNG-001',
  },
  {
    id: 'txn-004',
    userId: 'user-001',
    type: 'bet',
    amount: -1000,
    status: 'completed',
    timestamp: '2025-01-26T09:45:00Z',
    description: 'Dragon vs Tiger bet - Dragon',
    reference: 'BET-DT-001',
  },
  {
    id: 'txn-005',
    userId: 'user-001',
    type: 'bonus',
    amount: 250,
    status: 'completed',
    timestamp: '2025-01-26T10:00:00Z',
    description: 'Daily login bonus',
    reference: 'BONUS-LOGIN-001',
  },
  {
    id: 'txn-006',
    userId: 'user-001',
    type: 'withdrawal',
    amount: -3000,
    status: 'pending',
    method: 'bank',
    timestamp: '2025-01-26T10:20:00Z',
    description: 'Withdrawal to bank account',
    reference: 'WD-202501261020',
  },
];

// ===== BONUSES =====

export const mockBonuses: Bonus[] = [
  {
    id: 'bonus-001',
    type: 'signup',
    title: 'Welcome Bonus',
    description: 'Sign up bonus for new users',
    amount: 500,
    status: 'claimed',
    claimedAt: '2024-01-15T10:30:00Z',
    requirements: ['Sign up with a valid email', 'Verify your account'],
    wagerRequirement: 1,
    expiryDays: 30,
  },
  {
    id: 'bonus-002',
    type: 'deposit',
    title: 'Deposit Match 100%',
    description: 'Get 100% bonus on your next deposit up to ₹5,000',
    amount: 5000,
    status: 'available',
    expiresAt: '2025-01-31T23:59:59Z',
    requirements: ['Deposit minimum ₹1,000', 'First deposit bonus'],
    wagerRequirement: 5,
    expiryDays: 30,
  },
  {
    id: 'bonus-003',
    type: 'cashback',
    title: 'Weekly Cashback',
    description: '10% cashback on all losses this week',
    amount: 750,
    status: 'available',
    expiresAt: '2025-01-28T23:59:59Z',
    requirements: ['Total losses ≥ ₹5,000', 'Active player status'],
    wagerRequirement: 3,
    expiryDays: 7,
  },
  {
    id: 'bonus-004',
    type: 'login',
    title: 'Daily Login Reward',
    description: 'Login today to claim your reward',
    amount: 250,
    status: 'available',
    expiresAt: '2025-01-26T23:59:59Z',
    requirements: ['Login daily for 7 days', 'No withdrawal in this period'],
    wagerRequirement: 2,
    expiryDays: 7,
  },
  {
    id: 'bonus-005',
    type: 'wager',
    title: 'Wager Milestone',
    description: 'Bonus for reaching ₹50,000 total bets',
    amount: 2000,
    status: 'active',
    requirements: ['Total bets ≥ ₹50,000', 'Across all games'],
    wagerRequirement: 10,
    expiryDays: 30,
  },
];

// ===== AGENT DATA =====

export const mockAgentStats: AgentStats = {
  totalReferrals: 45,
  activeReferrals: 32,
  totalCommission: 125340,
  pendingCommission: 8920,
  thisMonthCommission: 24560,
  conversionRate: 71.1,
};

export const mockAgentReferrals: AgentReferral[] = [
  {
    id: 'ref-001',
    name: 'Amit Patel',
    username: 'amitpatel',
    joinedAt: '2024-12-15T14:30:00Z',
    totalDeposit: 45000,
    totalBets: 123000,
    commission: 6150,
    commissionEarned: 6150,
    isActive: true,
  },
  {
    id: 'ref-002',
    name: 'Sneha Reddy',
    username: 'snehareddy',
    joinedAt: '2024-12-20T09:15:00Z',
    totalDeposit: 28000,
    totalBets: 67000,
    commission: 3350,
    commissionEarned: 3350,
    isActive: true,
  },
  {
    id: 'ref-003',
    name: 'Vikram Singh',
    username: 'vikramsingh',
    joinedAt: '2025-01-05T11:45:00Z',
    totalDeposit: 12000,
    totalBets: 24000,
    commission: 1200,
    commissionEarned: 1200,
    isActive: true,
  },
  {
    id: 'ref-004',
    name: 'Anita Desai',
    username: 'anitadesai',
    joinedAt: '2024-11-10T16:20:00Z',
    totalDeposit: 89000,
    totalBets: 234000,
    commission: 11700,
    commissionEarned: 11700,
    isActive: false,
  },
];

// ===== ADMIN DATA =====

export const mockAdminAnalytics: AdminAnalytics = {
  totalUsers: 12543,
  activeUsers: 8921,
  totalDeposits: 45678900,
  totalWithdrawals: 32456780,
  totalBets: 234567890,
  totalRevenue: 13222120,
  pendingWithdrawals: 234500,
  newUsersToday: 156,
};

export const mockAdminDashboardData: AdminDashboardData = {
  analytics: mockAdminAnalytics,
  recentDeposits: [
    {
      id: 'dep-001',
      userId: 'user-123',
      type: 'deposit',
      amount: 15000,
      status: 'completed',
      method: 'upi',
      timestamp: '2025-01-26T10:30:00Z',
      description: 'Deposit via UPI - Rajesh Kumar',
    },
    {
      id: 'dep-002',
      userId: 'user-456',
      type: 'deposit',
      amount: 8500,
      status: 'completed',
      method: 'paytm',
      timestamp: '2025-01-26T10:28:00Z',
      description: 'Deposit via Paytm - Priya Sharma',
    },
    {
      id: 'dep-003',
      userId: 'user-789',
      type: 'deposit',
      amount: 25000,
      status: 'completed',
      method: 'crypto',
      timestamp: '2025-01-26T10:25:00Z',
      description: 'Deposit via Crypto - Amit Singh',
    },
  ],
  recentWithdrawals: [
    {
      id: 'wd-001',
      userId: 'user-234',
      type: 'withdrawal',
      amount: 12000,
      status: 'pending',
      method: 'bank',
      timestamp: '2025-01-26T10:20:00Z',
      description: 'Withdrawal to bank - Sneha Patel',
    },
    {
      id: 'wd-002',
      userId: 'user-567',
      type: 'withdrawal',
      amount: 5500,
      status: 'completed',
      method: 'upi',
      timestamp: '2025-01-26T10:15:00Z',
      description: 'Withdrawal via UPI - Vikram Kumar',
    },
  ],
  topPlayers: [
    { id: 'user-1001', name: 'Rahul Verma', totalBets: 456780, totalWins: 389650, profit: -67130 },
    { id: 'user-1002', name: 'Deepak Sharma', totalBets: 389450, totalWins: 421230, profit: 31780 },
    { id: 'user-1003', name: 'Meera Kapoor', totalBets: 345670, totalWins: 298900, profit: -46770 },
  ],
  gameRevenue: [
    { game: 'cricket', revenue: 4567890, bets: 23456 },
    { game: 'aviator', revenue: 3456780, bets: 45678 },
    { game: 'dragon-tiger', revenue: 2345670, bets: 12345 },
    { game: 'wingo', revenue: 1567890, bets: 67890 },
    { game: 'baccarat', revenue: 987650, bets: 5678 },
    { game: 'plinko', revenue: 567890, bets: 34567 },
  ],
};

// ===== HELPER FUNCTIONS =====

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getGameIcon(gameType: GameType): string {
  const game = mockGames.find(g => g.type === gameType);
  return game?.icon || '🎮';
}

export function getTransactionColor(type: TransactionType): string {
  switch (type) {
    case 'deposit':
    case 'win':
    case 'bonus':
    case 'commission':
      return 'text-green-500';
    case 'withdrawal':
    case 'bet':
      return 'text-red-500';
    default:
      return 'text-gray-400';
  }
}

export function getStatusColor(status: TransactionStatus): string {
  switch (status) {
    case 'completed':
      return 'text-green-500';
    case 'pending':
      return 'text-yellow-500';
    case 'failed':
    case 'cancelled':
      return 'text-red-500';
    default:
      return 'text-gray-400';
  }
}

// ===== GAME CONTROL SETTINGS =====

export interface GameControlSettings {
  gameType: GameType;
  winRate: number; // 0-100 percentage
  isActive: boolean;
  lastUpdated: string;
  updatedBy: string;
}

export const mockGameControls: GameControlSettings[] = [
  {
    gameType: 'aviator',
    winRate: 45, // 45% win rate for players
    isActive: true,
    lastUpdated: '2025-01-26T10:00:00Z',
    updatedBy: 'admin',
  },
  {
    gameType: 'plinko',
    winRate: 48, // 48% win rate for players
    isActive: true,
    lastUpdated: '2025-01-26T10:00:00Z',
    updatedBy: 'admin',
  },
  {
    gameType: 'baccarat',
    winRate: 49, // 49% win rate for players
    isActive: true,
    lastUpdated: '2025-01-26T10:00:00Z',
    updatedBy: 'admin',
  },
  {
    gameType: 'wingo',
    winRate: 33, // 33% win rate (1 out of 3 colors)
    isActive: true,
    lastUpdated: '2025-01-26T10:00:00Z',
    updatedBy: 'admin',
  },
  {
    gameType: 'dragon-tiger',
    winRate: 50, // 50% win rate (even game)
    isActive: true,
    lastUpdated: '2025-01-26T10:00:00Z',
    updatedBy: 'admin',
  },
  {
    gameType: 'cricket',
    winRate: 47, // 47% win rate for players
    isActive: true,
    lastUpdated: '2025-01-26T10:00:00Z',
    updatedBy: 'admin',
  },
];

// Helper function to get game control settings
export function getGameControl(gameType: GameType): GameControlSettings | undefined {
  return mockGameControls.find(control => control.gameType === gameType);
}

// Helper function to determine game outcome based on win rate
export function shouldPlayerWin(gameType: GameType): boolean {
  const control = getGameControl(gameType);
  if (!control || !control.isActive) {
    // Default 50% if no control found
    return Math.random() < 0.5;
  }

  // Return true if random number is less than win rate percentage
  return Math.random() * 100 < control.winRate;
}
