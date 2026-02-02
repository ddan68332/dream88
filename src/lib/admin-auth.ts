/**
 * Admin Authentication Utilities
 *
 * Helper functions for admin authentication and session management
 */

export interface AdminSession {
  username: string;
  role: 'admin';
  loginTime: string;
}

/**
 * Check if user is authenticated as admin
 */
export function isAdminAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const session = localStorage.getItem('admin_session');
    if (!session) return false;

    const adminSession: AdminSession = JSON.parse(session);
    return adminSession.role === 'admin';
  } catch {
    return false;
  }
}

/**
 * Get admin session data
 */
export function getAdminSession(): AdminSession | null {
  if (typeof window === 'undefined') return null;

  try {
    const session = localStorage.getItem('admin_session');
    if (!session) return null;

    return JSON.parse(session);
  } catch {
    return null;
  }
}

/**
 * Clear admin session (logout)
 */
export function clearAdminSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('admin_session');
}
