import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { gamesAPI } from '../../../lib/api';
import { Game, GameStructure, Room, Puzzle } from '../../../../shared/types';
import ThemeToggle from '../../../components/ThemeToggle';
import { useTheme } from '../../../hooks/useTheme';

/**
 * Page de jeu - Permet de jouer à un escape game
 */
export default function PlayGame() {
  const router = useRouter();
  const { id } = router.query;
  const { mounted } = useTheme();
  const [game, setGame] = useState<Game | null>(null);
  const [structure, setStructure] = useState<GameStructure | null>(null);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [puzzleAnswers, setPuzzleAnswers] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [startTime] = useState(Date.now());
  const [timeSpent, setTimeSpent] = useState(0);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id && typeof id === 'string') {
      loadGame(id);
    }
  }, [id]);

  useEffect(() => {
    if (structure) {
      const startRoom = structure.rooms.find((r) => r.id === structure.startRoomId);
      if (startRoom) {
        setCurrentRoom(startRoom);
      }
    }
  }, [structure]);

  // Timer
  useEffect(() => {
    if (!gameCompleted && structure?.timer) {
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setTimeSpent(elapsed);

        // Vérifier si le temps est écoulé
        if (structure.timer && elapsed >= structure.timer * 60) {
          handleTimeUp();
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [gameCompleted, structure, startTime]);

  /**
   * Charge le jeu
   */
  const loadGame = async (gameId: string) => {
    try {
      setLoading(true);
      const loadedGame = await gamesAPI.getById(gameId);
      setGame(loadedGame);
      setStructure(loadedGame.structure_json);
    } catch (err: any) {
      setError('Erreur lors du chargement du jeu');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Gère la fin du temps
   */
  const handleTimeUp = () => {
    setGameCompleted(true);
    alert('⏰ Temps écoulé ! Vous avez dépassé le temps limite.');
  };

  /**
   * Soumet une réponse à une énigme
   */
  const handleSubmitAnswer = (puzzle: Puzzle) => {
    const userAnswer = puzzleAnswers[puzzle.id]?.toLowerCase().trim();
    const correctAnswer = puzzle.answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      // Réponse correcte
      setScore(score + 10);
      alert('✅ Correct ! Vous pouvez passer à la suite.');
      
      // Marquer l'énigme comme résolue
      const nextPuzzleIndex = currentPuzzleIndex + 1;
      
      if (currentRoom && nextPuzzleIndex < currentRoom.puzzles.length) {
        // Passer à l'énigme suivante
        setCurrentPuzzleIndex(nextPuzzleIndex);
        setPuzzleAnswers({ ...puzzleAnswers, [puzzle.id]: '' });
      } else {
        // Toutes les énigmes de la salle sont résolues
        handleRoomComplete();
      }
    } else {
      // Réponse incorrecte
      alert('❌ Incorrect. Essayez encore ou utilisez un indice !');
    }
  };

  /**
   * Gère la complétion d'une salle
   */
  const handleRoomComplete = () => {
    if (!structure || !currentRoom) return;

    // Vérifier s'il y a une salle suivante
    const nextRoom = structure.rooms.find((r) => r.id === currentRoom.nextRoomId);

    if (nextRoom) {
      // Passer à la salle suivante
      setCurrentRoom(nextRoom);
      setCurrentPuzzleIndex(0);
      setPuzzleAnswers({});
      setRevealedHints({});
      alert('🎉 Félicitations ! Vous avez complété cette salle. Passage à la suivante...');
    } else {
      // Jeu terminé
      handleGameComplete();
    }
  };

  /**
   * Gère la fin du jeu
   */
  const handleGameComplete = () => {
    setGameCompleted(true);
    const finalTime = Math.floor((Date.now() - startTime) / 1000);
    setTimeSpent(finalTime);
    
    // Bonus de score selon le temps
    const timeBonus = structure?.timer 
      ? Math.max(0, (structure.timer * 60 - finalTime) * 2)
      : 0;
    
    setScore(score + timeBonus);
    alert(`🎊 Félicitations ! Vous avez complété l'escape game !\n\nScore: ${score + timeBonus}\nTemps: ${formatTime(finalTime)}`);
  };

  /**
   * Révèle un indice
   */
  const revealHint = (puzzleId: string) => {
    const currentHints = revealedHints[puzzleId] || 0;
    setRevealedHints({ ...revealedHints, [puzzleId]: currentHints + 1 });
    setScore(Math.max(0, score - 2)); // Pénalité pour utiliser un indice
  };

  /**
   * Formate le temps en minutes:secondes
   */
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!mounted) {
    return null;
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Chargement du jeu...</p>
      </main>
    );
  }

  if (error || !game || !structure || !currentRoom) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/play" className="text-primary-600 dark:text-primary-400">
              ← Retour
            </Link>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="card">
            <p className="text-red-600 dark:text-red-400">{error || 'Jeu introuvable'}</p>
          </div>
        </div>
      </main>
    );
  }

  const currentPuzzle = currentRoom.puzzles[currentPuzzleIndex];
  const hintsRevealed = currentPuzzle ? (revealedHints[currentPuzzle.id] || 0) : 0;
  const remainingTime = structure.timer 
    ? Math.max(0, structure.timer * 60 - timeSpent)
    : null;

  return (
    <>
      <Head>
        <title>{game.title} - EscapeLearn</title>
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
        {/* Header avec stats */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <Link href="/play" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                  ← Quitter
                </Link>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">{game.title}</h1>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Score: </span>
                  <span className="font-bold text-primary-600 dark:text-primary-400">{score}</span>
                </div>
                {remainingTime !== null && (
                  <div className="text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Temps: </span>
                    <span className={`font-bold ${remainingTime < 60 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
                      {formatTime(remainingTime)}
                    </span>
                  </div>
                )}
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        {/* Contenu du jeu */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {gameCompleted ? (
            <div className="card text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                🎊 Jeu terminé !
              </h2>
              <div className="space-y-4 mb-6">
                <p className="text-xl">
                  <span className="text-gray-600 dark:text-gray-400">Score final: </span>
                  <span className="font-bold text-primary-600 dark:text-primary-400">{score}</span>
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Temps total: {formatTime(timeSpent)}
                </p>
              </div>
              <Link href="/play" className="btn-primary inline-block">
                Retour aux jeux
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Salle actuelle */}
              <div className="card">
                <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {currentRoom.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {currentRoom.description}
                </p>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Énigme {currentPuzzleIndex + 1} / {currentRoom.puzzles.length}
                </div>
              </div>

              {/* Énigme actuelle */}
              {currentPuzzle && (
                <div className="card">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Type: {currentPuzzle.type}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                      {currentPuzzle.question}
                    </h3>
                  </div>

                  {/* Réponse */}
                  <div className="space-y-4">
                    <div>
                      <label className="label-field">Votre réponse</label>
                      <input
                        type="text"
                        value={puzzleAnswers[currentPuzzle.id] || ''}
                        onChange={(e) =>
                          setPuzzleAnswers({
                            ...puzzleAnswers,
                            [currentPuzzle.id]: e.target.value,
                          })
                        }
                        className="input-field"
                        placeholder="Entrez votre réponse..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleSubmitAnswer(currentPuzzle);
                          }
                        }}
                      />
                    </div>

                    <button
                      onClick={() => handleSubmitAnswer(currentPuzzle)}
                      className="btn-primary w-full"
                    >
                      Valider la réponse
                    </button>

                    {/* Indices */}
                    {currentPuzzle.hints.length > 0 && (
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                        <div className="flex justify-between items-center mb-2">
                          <label className="label-field mb-0">
                            Indices ({hintsRevealed} / {currentPuzzle.hints.length} révélés)
                          </label>
                          {hintsRevealed < currentPuzzle.hints.length && (
                            <button
                              onClick={() => revealHint(currentPuzzle.id)}
                              className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                            >
                              💡 Révéler un indice (-2 pts)
                            </button>
                          )}
                        </div>
                        <div className="space-y-2">
                          {currentPuzzle.hints.slice(0, hintsRevealed).map((hint, index) => (
                            <div
                              key={index}
                              className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-3 rounded text-sm text-gray-700 dark:text-gray-300"
                            >
                              💡 Indice {index + 1}: {hint}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Progression */}
              <div className="card">
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Progression</h3>
                <div className="space-y-2">
                  {structure.rooms.map((room, index) => (
                    <div
                      key={room.id}
                      className={`flex items-center gap-2 text-sm ${
                        room.id === currentRoom.id
                          ? 'text-primary-600 dark:text-primary-400 font-semibold'
                          : room.id === currentRoom.id || structure.rooms.findIndex((r) => r.id === currentRoom.id) > index
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-gray-400 dark:text-gray-600'
                      }`}
                    >
                      <span>
                        {room.id === currentRoom.id
                          ? '▶'
                          : structure.rooms.findIndex((r) => r.id === currentRoom.id) > index
                          ? '✓'
                          : '○'}
                      </span>
                      <span>{room.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

