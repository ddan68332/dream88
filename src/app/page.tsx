'use client';

/**
 * MyDream88 Landing Page
 *
 * Premium dark elegant gaming platform landing page featuring:
 * - Hero section with stunning visuals
 * - Featured games showcase
 * - Key features and benefits
 * - Live stats ticker
 */

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles,
  Trophy,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Gift,
  Crown,
  ArrowRight,
} from 'lucide-react';
import { mockGames, formatCurrency } from '@/lib/mock-data';
import { useEffect, useState } from 'react';

export default function LandingPage() {
  const [onlinePlayers, setOnlinePlayers] = useState(8234);
  const [todayWinners, setTodayWinners] = useState(1456);

  // Animate live stats
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlinePlayers((prev) => prev + Math.floor(Math.random() * 10 - 5));
      setTodayWinners((prev) => prev + Math.floor(Math.random() * 3));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Crown className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              MyDream<span className="text-primary">88</span>
            </span>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#games" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Games
            </Link>
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Features
            </Link>
            <Link href="#promotions" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Promotions
            </Link>
            <div className="ml-4 flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button size="sm" className="gold-gradient" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="outline" size="sm" className="md:hidden">
            Menu
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-background to-blue-900/20" />
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center">
            {/* Live Badge */}
            <Badge variant="outline" className="mb-6 animate-pulse-glow border-primary/50 bg-primary/10 px-4 py-1.5">
              <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
              {onlinePlayers.toLocaleString()} Players Online
            </Badge>

            {/* Hero Title */}
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              India's Most Trusted
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Gaming Platform
              </span>
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Experience premium online gaming with Wingo, Dragon vs Tiger, Baccarat, Aviator, Plinko, and live cricket betting.
              Join thousands of winners today!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="gold-gradient h-14 px-8 text-lg font-semibold" asChild>
                <Link href="/signup">
                  Start Playing <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg" asChild>
                <Link href="#games">View All Games</Link>
              </Button>
            </div>

            {/* Live Stats */}
            <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div className="glass-card rounded-lg p-4 transition-smooth hover:scale-105">
                <div className="text-3xl font-bold text-primary">{onlinePlayers.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Online Now</div>
              </div>
              <div className="glass-card rounded-lg p-4 transition-smooth hover:scale-105">
                <div className="text-3xl font-bold text-primary">{todayWinners.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Today's Winners</div>
              </div>
              <div className="glass-card rounded-lg p-4 transition-smooth hover:scale-105">
                <div className="text-3xl font-bold text-primary">₹45.6L</div>
                <div className="text-sm text-muted-foreground">Paid Today</div>
              </div>
              <div className="glass-card rounded-lg p-4 transition-smooth hover:scale-105">
                <div className="text-3xl font-bold text-primary">12.5K+</div>
                <div className="text-sm text-muted-foreground">Total Users</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section id="games" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">Featured Games</h2>
            <p className="text-lg text-muted-foreground">
              Choose from our premium collection of games and start winning
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mockGames.map((game) => (
              <Card key={game.id} className="group glass-card transition-smooth hover:scale-105 hover:border-primary/50">
                <CardHeader>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-4xl">
                      {game.icon}
                    </div>
                    {game.isLive && (
                      <Badge variant="outline" className="border-primary/50 bg-primary/10">
                        <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
                        LIVE
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-2xl">{game.name}</CardTitle>
                  <CardDescription className="text-base">{game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <div>
                      <div className="text-muted-foreground">Min Bet</div>
                      <div className="font-semibold text-primary">{formatCurrency(game.minBet)}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Max Bet</div>
                      <div className="font-semibold text-accent">{formatCurrency(game.maxBet)}</div>
                    </div>
                  </div>
                  <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {game.players.toLocaleString()} playing
                  </div>
                  <Button className="w-full gold-gradient font-semibold" asChild>
                    <Link href={`/games/${game.type}`}>Play Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">Why Choose MyDream88?</h2>
            <p className="text-lg text-muted-foreground">
              Experience the best gaming platform with unmatched features
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="glass-card text-center transition-smooth hover:scale-105 hover:border-primary/50">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Instant Withdrawals</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get your winnings instantly via UPI, Paytm, Bank, or Crypto
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-card text-center transition-smooth hover:scale-105 hover:border-primary/50">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>100% Secure</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Bank-level security with encrypted transactions and data protection
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-card text-center transition-smooth hover:scale-105 hover:border-primary/50">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Amazing Bonuses</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Welcome bonus, deposit match, cashback, and daily rewards
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-card text-center transition-smooth hover:scale-105 hover:border-primary/50">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Fair Gaming</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Provably fair games with transparent results and verified RNG
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Promotions Section */}
      <section id="promotions" className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card rounded-2xl p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <Badge className="mb-4 gold-gradient">
                  <Sparkles className="mr-1 h-4 w-4" />
                  Special Offer
                </Badge>
                <h2 className="mb-4 text-4xl font-bold">
                  Get 100% Welcome Bonus
                  <br />
                  <span className="text-primary">Up to ₹10,000</span>
                </h2>
                <p className="mb-6 text-lg text-muted-foreground">
                  Sign up today and get a massive 100% match bonus on your first deposit.
                  Plus, enjoy daily login rewards and cashback on all bets!
                </p>
                <ul className="mb-8 space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </div>
                    <span>100% First Deposit Match</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                      <Gift className="h-4 w-4 text-primary" />
                    </div>
                    <span>₹500 Sign-up Bonus</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <span>Daily Login Rewards</span>
                  </li>
                </ul>
                <Button size="lg" className="gold-gradient h-12 px-8 text-lg font-semibold" asChild>
                  <Link href="/signup">
                    Claim Bonus Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Weekly Cashback</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">10%</div>
                    <p className="text-sm text-muted-foreground">On all losses</p>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Referral Bonus</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">₹1,000</div>
                    <p className="text-sm text-muted-foreground">Per referral</p>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">VIP Rewards</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">5X</div>
                    <p className="text-sm text-muted-foreground">Loyalty points</p>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Daily Bonus</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">₹250</div>
                    <p className="text-sm text-muted-foreground">Login reward</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                  <Crown className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">
                  MyDream<span className="text-primary">88</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                India's most trusted gaming platform with instant withdrawals and fair gaming.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Games</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/games/wingo" className="hover:text-primary">Wingo</Link></li>
                <li><Link href="/games/dragon-tiger" className="hover:text-primary">Dragon vs Tiger</Link></li>
                <li><Link href="/games/baccarat" className="hover:text-primary">Baccarat</Link></li>
                <li><Link href="/games/aviator" className="hover:text-primary">Aviator</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/help" className="hover:text-primary">Help Center</Link></li>
                <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                <li><Link href="/terms" className="hover:text-primary">Terms & Conditions</Link></li>
                <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Payment Methods</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">UPI</Badge>
                <Badge variant="outline">Paytm</Badge>
                <Badge variant="outline">Bank</Badge>
                <Badge variant="outline">Crypto</Badge>
              </div>
              <div className="mt-4">
                <Shield className="mb-2 h-8 w-8 text-primary" />
                <p className="text-xs text-muted-foreground">
                  100% Secure & Encrypted
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 MyDream88. All rights reserved.</p>
            <p className="mt-2 flex items-center justify-center gap-4 flex-wrap">
              <span>Play responsibly. 18+ only.</span>
              <span className="text-muted-foreground/50">|</span>
              <Link href="/admin/login" className="text-primary hover:text-primary/80 transition-colors font-medium">
                Dream88
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
