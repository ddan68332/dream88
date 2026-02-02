'use client';

/**
 * Games Layout
 *
 * Protects all game routes - requires authentication to play
 */

import { ProtectedRoute } from '@/components/protected-route';

export default function GamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
