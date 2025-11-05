import axios from 'axios';
import { RegisterDto, LoginDto, AuthResponse, Game } from '../../shared/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/**
 * Instance axios configurée avec l'URL de base de l'API
 */
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT aux requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * API d'authentification
 */
export const authAPI = {
  /**
   * Inscription
   */
  register: async (data: RegisterDto): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  /**
   * Connexion
   */
  login: async (data: LoginDto): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  /**
   * Récupère le profil de l'utilisateur connecté
   */
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

/**
 * API des jeux
 */
export const gamesAPI = {
  /**
   * Récupère tous les jeux
   */
  getAll: async (): Promise<Game[]> => {
    const response = await api.get('/games');
    return response.data;
  },

  /**
   * Récupère un jeu par son ID
   */
  getById: async (id: string): Promise<Game> => {
    const response = await api.get(`/games/${id}`);
    return response.data;
  },

  /**
   * Récupère les jeux de l'utilisateur connecté
   */
  getMyGames: async (): Promise<Game[]> => {
    const response = await api.get('/games/author/my');
    return response.data;
  },

  /**
   * Crée un nouveau jeu
   */
  create: async (gameData: Partial<Game>): Promise<Game> => {
    const response = await api.post('/games', gameData);
    return response.data;
  },

  /**
   * Crée un jeu d'exemple
   */
  createExample: async (): Promise<Game> => {
    const response = await api.post('/games/example');
    return response.data;
  },
};

/**
 * API de test de connexion
 */
export const testAPI = {
  /**
   * Test de connexion avec le backend
   */
  testConnection: async () => {
    try {
      const response = await api.get('/games');
      return { success: true, message: 'Connexion réussie', data: response.data };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erreur de connexion',
        error: error.message,
      };
    }
  },
};

export default api;

