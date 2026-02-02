'use client';

import { ZyloProvider as ZyloAuthProvider } from '@humanikio/auth-react';
import { ZyloConfig } from '@humanikio/shared';

/**
 * Zylo Provider Wrapper
 *
 * Wraps the app with ZyloProvider and provides auth context.
 */

const config: ZyloConfig = {
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID || '',
  features: {},
  environment: (process.env.NODE_ENV as 'development' | 'production') || 'development',
};

export function ZyloProvider({ children }: { children: React.ReactNode }) {
  return <ZyloAuthProvider config={config}>{children}</ZyloAuthProvider>;
}
