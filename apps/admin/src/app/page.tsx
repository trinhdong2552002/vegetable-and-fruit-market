'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Leaf } from 'lucide-react';
import { MockAuthRepository } from '../infrastructure/repositories/mock-auth.repository';

const authRepository = new MockAuthRepository();

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const session = authRepository.getSession();
    if (session) {
      router.replace('/auth/role-management');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Leaf className="h-5 w-5 animate-pulse text-emerald-600" />
        <span>Redirecting...</span>
      </div>
    </div>
  );
}
