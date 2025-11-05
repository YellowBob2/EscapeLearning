import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuthStore } from '../lib/store';
import { testAPI } from '../lib/api';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

/**
 * Page d'accueil de l'application EscapeLearn
 */
export default function Home() {
  const { isAuthenticated, user } = useAuthStore();
  const { mounted } = useTheme();
  const [connectionStatus, setConnectionStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  /**
   * Teste la connexion avec le backend au chargement
   */
  useEffect(() => {
    const testConnection = async () => {
      const result = await testAPI.testConnection();
      setConnectionStatus({
        success: result.success,
        message: result.message,
      });
    };
    testConnection();
  }, []);

  if (!mounted) {
    return null; // Évite le flash de contenu non stylé
  }

  return (
    <>
      <Head>
        <title>EscapeLearn - Plateforme d&apos;Escape Games Pédagogiques</title>
        <meta name="description" content="Créez et jouez à des escape games pédagogiques interactifs" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-primary-700 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 transition-colors">
                EscapeLearn
              </Link>
              <nav className="flex items-center gap-4">
                <ThemeToggle />
                {isAuthenticated ? (
                  <>
                    <span className="text-gray-600 dark:text-gray-300 hidden sm:inline">Bonjour, {user?.name}</span>
                    <Link
                      href="/auth/logout"
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                    >
                      Déconnexion
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth/login"
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                    >
                      Connexion
                    </Link>
                    <Link
                      href="/auth/register"
                      className="bg-primary-600 dark:bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
                    >
                      Inscription
                    </Link>
                  </>
                )}
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Créez et Jouez à des Escape Games Pédagogiques
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Une plateforme interactive pour apprendre en s&apos;amusant
            </p>

            {/* Statut de connexion backend */}
            {connectionStatus && (
              <div
                className={`inline-block px-4 py-2 rounded-lg mb-8 ${
                  connectionStatus.success
                    ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border border-green-300 dark:border-green-700'
                    : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border border-red-300 dark:border-red-700'
                }`}
              >
                {connectionStatus.message}
              </div>
            )}

            {/* Navigation principale */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/create"
                className="bg-primary-600 dark:bg-primary-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                🎨 Créer
              </Link>
              <Link
                href="/play"
                className="bg-primary-500 dark:bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-600 dark:hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                🎮 Jouer
              </Link>
              <Link
                href="/analyze"
                className="bg-primary-400 dark:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-500 dark:hover:bg-primary-600 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                📊 Analyser
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">🎨 Création</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Créez des escape games interactifs avec un éditeur drag & drop.
                Ajoutez des énigmes, des médias et personnalisez votre scénario.
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">🎮 Jeu</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Jouez à des escape games créés par la communauté. Résolvez les
                énigmes, progressez dans les salles et relevez le défi !
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">📊 Analyse</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Suivez les performances des joueurs, analysez les résultats et
                exportez les données pour vos évaluations.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 EscapeLearn. Tous droits réservés.</p>
          </div>
        </footer>
      </main>
    </>
  );
}

