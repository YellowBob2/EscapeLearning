import { create } from 'zustand';
import { User } from '../../shared/types';

/**
 * Interface pour le store d'authentification
 */
interface AuthState {
  user: Omit<User, 'password_hash'> | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: Omit<User, 'password_hash'>, token: string) => void;
  logout: () => void;
}

/**
 * Store Zustand pour la gestion de l'état d'authentification
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  /**
   * Définit l'utilisateur connecté et le token
   */
  setAuth: (user, token) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
    set({ user, token, isAuthenticated: true });
  },

  /**
   * Déconnecte l'utilisateur
   */
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    set({ user: null, token: null, isAuthenticated: false });
  },
}));

