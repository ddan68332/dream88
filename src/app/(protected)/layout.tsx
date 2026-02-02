'use client';

/**
 * Protected Layout
 *
 * Layout wrapper for all protected (authenticated) pages
 */

import { ProtectedRoute } from '@/components/protected-route';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
