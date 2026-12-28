import { AuthSession, LoginCredentials } from '../entities/admin.types';

export interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<AuthSession>;
  logout(): Promise<void>;
  getSession(): AuthSession | null;
}
