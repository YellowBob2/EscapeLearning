import Head from 'next/head';
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

/**
 * Page d'analyse (à implémenter)
 */
export default function Analyze() {
  const { mounted } = useTheme();

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Analyser - EscapeLearn</title>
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
          <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Analyser les Résultats</h1>

          <div className="card">
            <p className="text-gray-600 dark:text-gray-400">
              Cette fonctionnalité sera disponible dans une prochaine version.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

