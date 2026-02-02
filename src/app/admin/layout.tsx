'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { NavigationHeader } from '@/components/navigation-header';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  LayoutDashboard,
  Users,
  Settings,
  DollarSign,
  Gift,
  FileText,
  TrendingUp,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNavItems = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
    description: 'Overview & Analytics',
  },
  {
    title: 'User Management',
    href: '/admin/users',
    icon: Users,
    description: 'Manage users & accounts',
  },
  {
    title: 'Withdrawals',
    href: '/admin/withdrawals',
    icon: DollarSign,
    description: 'Approve withdrawal requests',
  },
  {
    title: 'Promotions',
    href: '/admin/promotions',
    icon: Gift,
    description: 'Manage bonuses & offers',
  },
  {
    title: 'Game Control',
    href: '/admin/game-control',
    icon: Settings,
    description: 'Configure game settings',
  },
  {
    title: 'Transactions',
    href: '/admin/transactions',
    icon: FileText,
    description: 'View all transactions',
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: TrendingUp,
    description: 'Detailed reports',
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check admin authentication
  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAdminAuthenticated();
      setIsAuthenticated(authenticated);

      // Redirect to admin login if not authenticated and not already on login page
      if (!authenticated && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    };

    checkAuth();
  }, [pathname, router]);

  // Don't render admin panel until authentication is checked
  if (!isAuthenticated && pathname !== '/admin/login') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f35] to-[#0a0e1a]">
      <NavigationHeader />

      <div className="flex">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={cn(
            'fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#1a1f35]/95 backdrop-blur border-r border-[#FFD700]/20 transition-transform duration-300 lg:translate-x-0',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex flex-col h-full pt-20">
            {/* Mobile Close Button */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Admin Title */}
            <div className="px-6 py-4 border-b border-[#FFD700]/20">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Settings className="w-6 h-6 text-[#FFD700]" />
                Admin Panel
              </h2>
              <p className="text-sm text-gray-400 mt-1">Manage your platform</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 overflow-y-auto">
              <ul className="space-y-1">
                {adminNavItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/admin' && pathname?.startsWith(item.href));
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative overflow-hidden',
                          isActive
                            ? 'bg-gradient-to-r from-[#FFD700]/20 to-[#FFA500]/10 text-white border border-[#FFD700]/30'
                            : 'text-gray-400 hover:text-white hover:bg-[#0a0e1a]/50'
                        )}
                      >
                        {/* Active Indicator */}
                        {isActive && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#FFD700] to-[#FFA500]" />
                        )}

                        <Icon className={cn('w-5 h-5', isActive ? 'text-[#FFD700]' : '')} />
                        <div className="flex-1">
                          <div className="font-medium">{item.title}</div>
                          <div className="text-xs opacity-70">{item.description}</div>
                        </div>
                        {isActive && <ChevronRight className="w-4 h-4 text-[#FFD700]" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-[#FFD700]/20">
              <p className="text-xs text-gray-500">
                MyDream88 Admin v1.0
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden fixed bottom-4 right-4 z-30 p-4 bg-gradient-to-r from-[#FFD700] to-[#FFA500] rounded-full shadow-lg text-black"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Page Content */}
          <main className="p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
