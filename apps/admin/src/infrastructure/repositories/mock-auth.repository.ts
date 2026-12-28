import { AuthSession, LoginCredentials } from '../../domain/entities/admin.types';
import { IAuthRepository } from '../../domain/repositories/auth.repository';

const SESSION_KEY = 'fm_admin_session';
const COOKIE_KEY = 'fm_admin_auth';

const MOCK_ADMIN_EMAIL = 'admin@fruitmarket.com';
const MOCK_ADMIN_PASSWORD = 'Admin@12345';

export class MockAuthRepository implements IAuthRepository {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (
      credentials.email.trim().toLowerCase() !== MOCK_ADMIN_EMAIL ||
      credentials.password !== MOCK_ADMIN_PASSWORD
    ) {
      throw new Error('Invalid email or password.');
    }

    const session: AuthSession = {
      email: MOCK_ADMIN_EMAIL,
      name: 'Market Super Admin',
      role: 'Super Admin',
      token: 'mock-jwt-admin-token-2026',
    };

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      document.cookie = `${COOKIE_KEY}=1; path=/; max-age=86400; SameSite=Lax`;
    }

    return session;
  }

  async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(SESSION_KEY);
      document.cookie = `${COOKIE_KEY}=; path=/; max-age=0; SameSite=Lax`;
    }
  }

  getSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthSession;
    } catch {
      return null;
    }
  }
}
