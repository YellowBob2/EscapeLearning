import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuthStore } from '../lib/store';
import { gamesAPI } from '../lib/api';
import { Game } from '../../shared/types';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

/**
 * Page de création de jeux
 */
export default function Create() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const { mounted } = useTheme();
  const [myGames, setMyGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    loadMyGames();
  }, [isAuthenticated, router]);

  /**
   * Charge les jeux de l'utilisateur connecté
   */
  const loadMyGames = async () => {
    try {
      const games = await gamesAPI.getMyGames();
      setMyGames(games);
    } catch (err: any) {
      setError('Erreur lors du chargement des jeux');
    }
  };

  /**
   * Crée un jeu d'exemple
   */
  const handleCreateExample = async () => {
    setLoading(true);
    setError('');
    try {
      await gamesAPI.createExample();
      await loadMyGames();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la création du jeu');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || !isAuthenticated) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Créer - EscapeLearn</title>
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-primary-700 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 transition-colors">
                EscapeLearn
              </Link>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <Link href="/" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                  ← Retour
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Créer un Escape Game</h1>

          {error && (
            <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="card mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Actions rapides</h2>
            <div className="flex gap-4">
              <Link
                href="/game/create"
                className="btn-primary bg-green-600 hover:bg-green-700"
              >
                ✨ Créer un nouveau jeu
              </Link>
              <button
                onClick={handleCreateExample}
                disabled={loading}
                className="btn-primary"
              >
                {loading ? 'Création...' : 'Créer un jeu d\'exemple'}
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Créez un nouveau jeu personnalisé ou un jeu d&apos;exemple pour tester la plateforme
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Mes jeux ({myGames.length})</h2>
            {myGames.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">Aucun jeu créé pour le moment.</p>
            ) : (
              <div className="grid gap-4">
                {myGames.map((game) => (
                  <div key={game.id} className="border border-gray-200 dark:border-gray-700 p-4 rounded-lg bg-gray-50 dark:bg-gray-900 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{game.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{game.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          Créé le {new Date(game.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Link
                          href={`/game/play/${game.id}`}
                          className="btn-primary text-sm"
                        >
                          Jouer
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

