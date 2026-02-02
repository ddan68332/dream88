'use client';

/**
 * Navigation Header Component
 *
 * Displays the main navigation with logo, menu, wallet balance, and user menu.
 * Adapts based on authentication state.
 */

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Crown,
  Menu,
  User,
  Wallet,
  History,
  Gift,
  Settings,
  LogOut,
  LayoutDashboard,
  Users,
} from 'lucide-react';
import { formatCurrency, mockCurrentUser } from '@/lib/mock-data';
import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';

interface NavigationHeaderProps {
  showBalance?: boolean;
}

export function NavigationHeader({ showBalance = true }: NavigationHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const isAuthenticated = !!user;

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Crown className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            MyDream<span className="text-primary">88</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Dashboard
              </Link>
              <Link
                href="/games"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Games
              </Link>
              <Link
                href="/bonuses"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Bonuses
              </Link>
              <Link
                href="/agent"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Agent
              </Link>
            </>
          ) : (
            <>
              <Link
                href="#games"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Games
              </Link>
              <Link
                href="#features"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Features
              </Link>
              <Link
                href="#promotions"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Promotions
              </Link>
            </>
          )}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              {/* Wallet Balance */}
              {showBalance && (
                <Link href="/wallet">
                  <div className="glass-card hidden items-center gap-2 rounded-lg px-4 py-2 transition-smooth hover:scale-105 lg:flex">
                    <Wallet className="h-4 w-4 text-primary" />
                    <div>
                      <div className="text-xs text-muted-foreground">Balance</div>
                      <div className="font-bold text-primary">{formatCurrency(mockCurrentUser.balance)}</div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Quick Actions */}
              <Link href="/deposit">
                <Button size="sm" className="gold-gradient hidden lg:flex">
                  + Deposit
                </Button>
              </Link>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass-card">
                  <DropdownMenuLabel>
                    <div>
                      <div className="font-semibold">{mockCurrentUser.name}</div>
                      <div className="text-xs text-muted-foreground">{mockCurrentUser.email}</div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer">
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wallet" className="flex items-center gap-2 cursor-pointer">
                      <Wallet className="h-4 w-4" />
                      Wallet
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/transactions" className="flex items-center gap-2 cursor-pointer">
                      <History className="h-4 w-4" />
                      Transactions
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/bonuses" className="flex items-center gap-2 cursor-pointer">
                      <Gift className="h-4 w-4" />
                      Bonuses
                    </Link>
                  </DropdownMenuItem>
                  {mockCurrentUser.isAgent && (
                    <DropdownMenuItem asChild>
                      <Link href="/agent" className="flex items-center gap-2 cursor-pointer">
                        <Users className="h-4 w-4" />
                        Agent Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/settings" className="flex items-center gap-2 cursor-pointer">
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer text-red-500" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" asChild className="hidden md:flex">
                <Link href="/login">Login</Link>
              </Button>
              <Button size="sm" className="gold-gradient" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="container mx-auto px-4 py-4">
            {isAuthenticated ? (
              <>
                {/* Mobile Balance */}
                {showBalance && (
                  <Link href="/wallet">
                    <div className="glass-card mb-4 flex items-center justify-between rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <Wallet className="h-5 w-5 text-primary" />
                        <span className="font-semibold">Balance</span>
                      </div>
                      <span className="text-lg font-bold text-primary">
                        {formatCurrency(mockCurrentUser.balance)}
                      </span>
                    </div>
                  </Link>
                )}

                {/* Mobile Navigation Links */}
                <div className="space-y-2">
                  <Link
                    href="/dashboard"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/games"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Games
                  </Link>
                  <Link
                    href="/bonuses"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Bonuses
                  </Link>
                  <Link
                    href="/agent"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Agent
                  </Link>
                </div>

                {/* Mobile Quick Actions */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button className="gold-gradient" asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/deposit">+ Deposit</Link>
                  </Button>
                  <Button variant="outline" asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/withdraw">Withdraw</Link>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <Link
                    href="#games"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Games
                  </Link>
                  <Link
                    href="#features"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Features
                  </Link>
                  <Link
                    href="#promotions"
                    className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Promotions
                  </Link>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button variant="outline" asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button className="gold-gradient" asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
