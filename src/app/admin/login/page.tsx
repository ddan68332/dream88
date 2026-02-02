'use client';

/**
 * Admin Login Page
 *
 * Separate login page for administrators with hardcoded credentials
 * Admin credentials: admin / Dream88@2025
 */

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Shield, AlertCircle } from 'lucide-react';

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'Dream88@2025',
};

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // Validate admin credentials
      if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        // Store admin session
        localStorage.setItem('admin_session', JSON.stringify({
          username: 'admin',
          role: 'admin',
          loginTime: new Date().toISOString(),
        }));

        // Redirect to admin dashboard
        router.push('/admin');
      } else {
        setError('Invalid admin credentials');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 bg-gradient-to-br from-[#0a0e1a] via-[#1a1f35] to-[#0a0e1a]">
      <Card className="w-full max-w-md bg-[#1a1f35]/80 border-[#FFD700]/20 backdrop-blur">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500]">
              <Shield className="h-8 w-8 text-black" />
            </div>
          </div>
          <CardTitle className="text-2xl text-center text-white">Admin Access</CardTitle>
          <CardDescription className="text-center">
            Enter your administrator credentials to continue
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-300">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={isSubmitting}
                className="bg-[#0a0e1a]/50 border-[#FFD700]/20 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isSubmitting}
                className="bg-[#0a0e1a]/50 border-[#FFD700]/20 text-white"
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-lg p-3" role="alert">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:opacity-90 text-black font-semibold" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in to Admin Panel'}
            </Button>
            <Link href="/" className="text-sm text-gray-400 hover:text-white text-center transition-colors">
              ← Back to Home
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
