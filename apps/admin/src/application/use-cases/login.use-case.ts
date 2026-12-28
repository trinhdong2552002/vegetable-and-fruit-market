import { UseCase } from '@market/shared-application';
import { AuthSession, LoginCredentials } from '../../domain/entities/admin.types';
import { IAuthRepository } from '../../domain/repositories/auth.repository';

export class LoginUseCase implements UseCase<LoginCredentials, AuthSession> {
  constructor(private readonly authRepository: IAuthRepository) {}

  execute(credentials: LoginCredentials): Promise<AuthSession> {
    if (!credentials.email.trim() || !credentials.password) {
      return Promise.reject(new Error('Email and password are required.'));
    }
    return this.authRepository.login(credentials);
  }
}
