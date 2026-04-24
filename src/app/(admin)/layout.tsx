// src/app/(admin)/layout.tsx
'use client';

import { useAuth } from '@/shared/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Si terminó de cargar, NO hay usuario, y NO estamos ya en la página de login... lo sacamos
    if (!loading && !user && pathname !== '/login') {
      router.push('/login');
    }
    // Si YA hay usuario y trata de entrar al login, lo mandamos al dashboard
    if (!loading && user && pathname === '/login') {
      router.push('/dashboard');
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return <>{children}</>;
}