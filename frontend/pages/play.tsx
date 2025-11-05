import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { gamesAPI } from '../lib/api';
import { Game } from '../../shared/types';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

/**
 * Page de jeu
 */
export default function Play() {
  const { mounted } = useTheme();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadGames();
  }, []);

  /**
   * Charge tous les jeux disponibles
   */
  const loadGames = async () => {
    try {
      const allGames = await gamesAPI.getAll();
      setGames(allGames);
    } catch (err: any) {
      setError('Erreur lors du chargement des jeux');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Jouer - EscapeLearn</title>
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
          <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Jouer à un Escape Game</h1>

          {error && (
            <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-gray-600 dark:text-gray-400">Chargement des jeux...</p>
          ) : games.length === 0 ? (
            <div className="card">
              <p className="text-gray-600 dark:text-gray-400">Aucun jeu disponible pour le moment.</p>
              <Link href="/create" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mt-4 inline-block transition-colors">
                Créer le premier jeu →
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map((game) => (
                <div key={game.id} className="card hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">{game.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{game.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                    Par {game.author?.name || 'Auteur inconnu'}
                  </p>
                  <Link
                    href={`/game/play/${game.id}`}
                    className="btn-primary w-full text-center block"
                  >
                    Jouer
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

