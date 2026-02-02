'use client';

/**
 * Profile Page
 *
 * User profile with account information and settings
 */

import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Crown,
  Shield,
  ArrowLeft,
  Edit,
} from 'lucide-react';
import Link from 'next/link';
import { mockCurrentUser, formatCurrency, formatDate } from '@/lib/mock-data';
import { useAuth } from '@/contexts/auth-context';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader showBalance />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-muted-foreground">Manage your account information</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Your personal details and account status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Profile Avatar & Name */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                      <User className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{mockCurrentUser.name}</h2>
                      <p className="text-muted-foreground">Member since {formatDate(mockCurrentUser.joinedAt)}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="glass-card rounded-lg p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        Email
                      </div>
                      <p className="font-semibold">{user?.email || mockCurrentUser.email}</p>
                    </div>

                    <div className="glass-card rounded-lg p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        Mobile
                      </div>
                      <p className="font-semibold">{mockCurrentUser.mobile}</p>
                    </div>

                    <div className="glass-card rounded-lg p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        Username
                      </div>
                      <p className="font-semibold">{mockCurrentUser.username}</p>
                    </div>

                    <div className="glass-card rounded-lg p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        Joined
                      </div>
                      <p className="font-semibold">{formatDate(mockCurrentUser.joinedAt)}</p>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full sm:w-auto" asChild>
                    <Link href="/security">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Profile
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Account Status */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      <span>Account Verification</span>
                    </div>
                    <Badge className="bg-green-500/20 text-green-500">Verified</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-primary" />
                      <span>VIP Level</span>
                    </div>
                    <Badge className="gold-gradient">{mockCurrentUser.vipLevel}</Badge>
                  </div>
                  {mockCurrentUser.isAgent && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-5 w-5 text-purple-500" />
                        <span>Agent Status</span>
                      </div>
                      <Badge className="bg-purple-500/20 text-purple-500">Active Agent</Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            <Card className="glass-card border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10">
              <CardHeader>
                <CardTitle>Wallet Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">{formatCurrency(mockCurrentUser.balance)}</div>
                  <p className="mt-2 text-sm text-muted-foreground">Available Balance</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Button className="gold-gradient" asChild>
                      <Link href="/wallet/deposit">Deposit</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/wallet/withdraw">Withdraw</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/transactions">View Transactions</Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/bets/history">Bet History</Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/bonuses">My Bonuses</Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/security">Security Settings</Link>
                  </Button>
                  {mockCurrentUser.isAgent && (
                    <Button variant="ghost" className="w-full justify-start" asChild>
                      <Link href="/agent">Agent Dashboard</Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
