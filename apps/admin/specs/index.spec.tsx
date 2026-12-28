import React from 'react';
import { render } from '@testing-library/react';
import Page from '../src/app/page';
import { MockAuthRepository } from '../src/infrastructure/repositories/mock-auth.repository';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: jest.fn(),
    push: jest.fn(),
  }),
}));

describe('Admin Page & Mock Auth', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Page />);
    expect(baseElement).toBeTruthy();
  });

  it('should authenticate valid mock admin credentials', async () => {
    const repo = new MockAuthRepository();
    const session = await repo.login({
      email: 'admin@fruitmarket.com',
      password: 'Admin@12345',
    });
    expect(session.email).toBe('admin@fruitmarket.com');
    expect(session.role).toBe('Super Admin');
  });

  it('should reject invalid mock admin credentials', async () => {
    const repo = new MockAuthRepository();
    await expect(
      repo.login({
        email: 'admin@fruitmarket.com',
        password: 'wrong-password',
      }),
    ).rejects.toThrow('Invalid email or password.');
  });
});
