import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from '../../lib/store';

/**
 * Page de déconnexion
 */
export default function Logout() {
  const router = useRouter();
  const { logout } = useAuthStore();

  useEffect(() => {
    logout();
    router.push('/');
  }, [logout, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">Déconnexion...</p>
    </div>
  );
}

