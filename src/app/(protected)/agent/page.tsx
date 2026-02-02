'use client';

/**
 * Agent Dashboard Page
 *
 * Agent referral system with commission tracking
 */

import { useState } from 'react';
import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Users,
  TrendingUp,
  Copy,
  Share2,
  Link as LinkIcon,
  CheckCircle,
  DollarSign,
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, formatDate, mockAgentReferrals, mockCurrentUser } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function AgentDashboardPage() {
  const { toast } = useToast();
  const referralCode = mockCurrentUser.referralCode || 'DREAM88USER';
  const referralLink = `https://mydream88.com/signup?ref=${referralCode}`;

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedLink(true);
    toast({
      title: 'Link Copied!',
      description: 'Referral link copied to clipboard.',
    });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopiedCode(true);
    toast({
      title: 'Code Copied!',
      description: 'Referral code copied to clipboard.',
    });
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Calculate stats
  const totalReferrals = mockAgentReferrals.length;
  const activeReferrals = mockAgentReferrals.filter((r) => r.isActive).length;
  const totalCommission = mockAgentReferrals.reduce((sum, r) => sum + r.commissionEarned, 0);
  const thisMonthCommission = mockAgentReferrals
    .filter((r) => {
      const date = new Date(r.joinedAt);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, r) => sum + r.commissionEarned, 0);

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
            <h1 className="text-3xl font-bold">Agent Dashboard</h1>
            <p className="text-muted-foreground">Manage your referrals and track commissions</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="glass-card border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Commission</p>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(totalCommission)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-green-500">{formatCurrency(thisMonthCommission)}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Referrals</p>
                  <p className="text-2xl font-bold">{totalReferrals}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                  <p className="text-2xl font-bold text-green-500">{activeReferrals}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Referral Links */}
          <div className="lg:col-span-2 space-y-6">
            {/* Referral Link Card */}
            <Card className="glass-card border-primary/50 bg-gradient-to-r from-primary/10 to-accent/10">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <LinkIcon className="h-5 w-5 text-primary" />
                  <CardTitle>Your Referral Link</CardTitle>
                </div>
                <CardDescription>Share this link to invite new users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={referralLink}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <Button
                    onClick={handleCopyLink}
                    className={copiedLink ? 'bg-green-500 hover:bg-green-600' : 'gold-gradient'}
                  >
                    {copiedLink ? (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="mb-2 block text-sm text-muted-foreground">Referral Code</label>
                    <div className="flex gap-2">
                      <Input
                        value={referralCode}
                        readOnly
                        className="font-mono text-lg font-bold"
                      />
                      <Button variant="outline" onClick={handleCopyCode}>
                        {copiedCode ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share on Social Media
                </Button>
              </CardContent>
            </Card>

            {/* Commission Info */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Commission Structure</CardTitle>
                <CardDescription>How you earn commissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="glass-card rounded-lg p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-semibold">Direct Referral Commission</span>
                      <Badge className="gold-gradient">5%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Earn 5% commission on all bets placed by users you directly refer
                    </p>
                  </div>

                  <div className="glass-card rounded-lg p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-semibold">Second Level Commission</span>
                      <Badge className="bg-purple-500/20 text-purple-500">2%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Earn 2% commission on bets from users referred by your referrals
                    </p>
                  </div>

                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                    <p className="text-sm">
                      <strong>Example:</strong> If your referral bets ₹1,000, you earn ₹50. If their referral bets ₹1,000, you earn ₹20.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Downline List */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Your Downline ({mockAgentReferrals.length})</CardTitle>
                <CardDescription>Users referred by you</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAgentReferrals.map((referral) => (
                    <div
                      key={referral.id}
                      className="flex items-center justify-between rounded-lg border border-border/50 p-4 transition-colors hover:bg-accent/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold">{referral.username}</div>
                          <div className="text-xs text-muted-foreground">
                            Joined: {formatDate(referral.joinedAt)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{formatCurrency(referral.commissionEarned)}</div>
                        <Badge
                          variant={referral.isActive ? 'default' : 'secondary'}
                          className={referral.isActive ? 'bg-green-500/20 text-green-500' : ''}
                        >
                          {referral.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  ))}

                  {mockAgentReferrals.length === 0 && (
                    <div className="py-12 text-center text-muted-foreground">
                      <Users className="mx-auto mb-4 h-16 w-16 opacity-50" />
                      <p className="text-lg font-semibold">No referrals yet</p>
                      <p className="text-sm">Share your referral link to start earning!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Rank */}
            <Card className="glass-card border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10">
              <CardHeader>
                <CardTitle>Agent Rank</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <Badge className="gold-gradient mb-2 text-lg px-4 py-2">Bronze Agent</Badge>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Refer 10 more users to reach Silver
                  </p>
                  <div className="mt-4 h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full w-[40%] bg-gradient-to-r from-primary to-accent" />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">4 / 10 users</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">New Referrals</span>
                    <span className="font-bold">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Commission</span>
                    <span className="font-bold text-primary">{formatCurrency(thisMonthCommission)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Users</span>
                    <span className="font-bold text-green-500">{activeReferrals}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Tips to Increase Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
                    Share your link on social media
                  </li>
                  <li className="flex gap-2">
                    <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
                    Engage with your downline
                  </li>
                  <li className="flex gap-2">
                    <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
                    Create content about gaming
                  </li>
                  <li className="flex gap-2">
                    <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
                    Help new users get started
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
