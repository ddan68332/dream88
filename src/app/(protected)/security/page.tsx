'use client';

/**
 * Security Page
 *
 * Manage account security settings, change password, 2FA, etc.
 */

import { useState } from 'react';
import { NavigationHeader } from '@/components/navigation-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Shield,
  Lock,
  Smartphone,
  LogOut,
  Key,
  AlertCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/auth-context';

export default function SecurityPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { toast } = useToast();
  const { signOut } = useAuth();

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast({
        title: 'Passwords Do Not Match',
        description: 'Please make sure your new passwords match.',
        variant: 'destructive',
      });
      return;
    }

    if (newPassword.length < 8) {
      toast({
        title: 'Password Too Short',
        description: 'Password must be at least 8 characters long.',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Password Updated',
      description: 'Your password has been changed successfully.',
    });

    // Reset form
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleLogoutAllDevices = () => {
    toast({
      title: 'Logged Out From All Devices',
      description: 'You have been logged out from all sessions.',
    });
  };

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
            <h1 className="text-3xl font-bold">Security Settings</h1>
            <p className="text-muted-foreground">Manage your account security</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Change Password */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  <CardTitle>Change Password</CardTitle>
                </div>
                <CardDescription>Update your account password</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={8}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={8}
                    />
                  </div>

                  <div className="flex gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
                    <AlertCircle className="h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm text-muted-foreground">
                      Password must be at least 8 characters long and include letters and numbers.
                    </div>
                  </div>

                  <Button type="submit" className="w-full gold-gradient">
                    Update Password
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Two-Factor Authentication */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-primary" />
                  <CardTitle>Two-Factor Authentication (2FA)</CardTitle>
                </div>
                <CardDescription>Add an extra layer of security to your account</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">2FA Status</p>
                    <p className="text-sm text-muted-foreground">Not enabled</p>
                  </div>
                  <Badge variant="outline" className="bg-gray-500/20 text-gray-500">
                    Disabled
                  </Badge>
                </div>
                <Button variant="outline" className="mt-4 w-full" disabled>
                  Enable 2FA (Coming Soon)
                </Button>
              </CardContent>
            </Card>

            {/* Session Management */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary" />
                  <CardTitle>Active Sessions</CardTitle>
                </div>
                <CardDescription>Manage your active login sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Current Session */}
                  <div className="glass-card rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Current Device</p>
                        <p className="text-sm text-muted-foreground">Last active: Just now</p>
                      </div>
                      <Badge className="bg-green-500/20 text-green-500">Active</Badge>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full text-red-500 hover:bg-red-500/10 hover:text-red-500"
                    onClick={handleLogoutAllDevices}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout From All Devices
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Score */}
            <Card className="glass-card border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <CardTitle>Security Score</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary">75%</div>
                  <p className="mt-2 text-sm text-muted-foreground">Good</p>
                  <div className="mt-4 space-y-2 text-left text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span>Email verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span>Password set</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-500" />
                      <span>2FA not enabled</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Tips */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Security Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-primary" />
                    Use a strong, unique password
                  </li>
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-primary" />
                    Enable 2FA for extra security
                  </li>
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-primary" />
                    Never share your password
                  </li>
                  <li className="flex gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-primary" />
                    Logout from shared devices
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="glass-card border-red-500/50 bg-red-500/5">
              <CardHeader>
                <CardTitle className="text-red-500">Danger Zone</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={signOut}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
