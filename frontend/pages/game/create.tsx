import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { useAuthStore } from '../../lib/store';
import { gamesAPI } from '../../lib/api';
import { GameStructure, Room, Puzzle } from '../../../shared/types';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../hooks/useTheme';

/**
 * Page de création d'un escape game
 */
export default function CreateGame() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { mounted } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timer, setTimer] = useState<number | undefined>(undefined);
  const [rooms, setRooms] = useState<Room[]>([
    {
      id: 'room1',
      name: 'Salle 1',
      description: 'Description de la salle',
      puzzles: [],
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, router]);

  if (!mounted || !isAuthenticated) {
    return null;
  }

  /**
   * Ajoute une nouvelle salle
   */
  const addRoom = () => {
    const newRoom: Room = {
      id: `room${rooms.length + 1}`,
      name: `Salle ${rooms.length + 1}`,
      description: 'Description de la salle',
      puzzles: [],
    };
    setRooms([...rooms, newRoom]);
  };

  /**
   * Met à jour une salle
   */
  const updateRoom = (roomId: string, updates: Partial<Room>) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, ...updates } : room)));
  };

  /**
   * Supprime une salle
   */
  const removeRoom = (roomId: string) => {
    if (rooms.length > 1) {
      setRooms(rooms.filter((room) => room.id !== roomId));
    }
  };

  /**
   * Ajoute une énigme à une salle
   */
  const addPuzzle = (roomId: string) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;

    const newPuzzle: Puzzle = {
      id: `puzzle${room.puzzles.length + 1}`,
      type: 'text',
      question: 'Question de l\'énigme ?',
      answer: 'Réponse',
      hints: [],
    };

    updateRoom(roomId, {
      puzzles: [...room.puzzles, newPuzzle],
    });
  };

  /**
   * Met à jour une énigme
   */
  const updatePuzzle = (roomId: string, puzzleId: string, updates: Partial<Puzzle>) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;

    const updatedPuzzles = room.puzzles.map((puzzle) =>
      puzzle.id === puzzleId ? { ...puzzle, ...updates } : puzzle
    );

    updateRoom(roomId, { puzzles: updatedPuzzles });
  };

  /**
   * Supprime une énigme
   */
  const removePuzzle = (roomId: string, puzzleId: string) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;

    updateRoom(roomId, {
      puzzles: room.puzzles.filter((p) => p.id !== puzzleId),
    });
  };

  /**
   * Ajoute un indice à une énigme
   */
  const addHint = (roomId: string, puzzleId: string) => {
    const room = rooms.find((r) => r.id === roomId);
    const puzzle = room?.puzzles.find((p) => p.id === puzzleId);
    if (!puzzle) return;

    updatePuzzle(roomId, puzzleId, {
      hints: [...puzzle.hints, 'Nouvel indice'],
    });
  };

  /**
   * Met à jour un indice
   */
  const updateHint = (roomId: string, puzzleId: string, hintIndex: number, value: string) => {
    const room = rooms.find((r) => r.id === roomId);
    const puzzle = room?.puzzles.find((p) => p.id === puzzleId);
    if (!puzzle) return;

    const updatedHints = [...puzzle.hints];
    updatedHints[hintIndex] = value;

    updatePuzzle(roomId, puzzleId, { hints: updatedHints });
  };

  /**
   * Supprime un indice
   */
  const removeHint = (roomId: string, puzzleId: string, hintIndex: number) => {
    const room = rooms.find((r) => r.id === roomId);
    const puzzle = room?.puzzles.find((p) => p.id === puzzleId);
    if (!puzzle) return;

    const updatedHints = puzzle.hints.filter((_, i) => i !== hintIndex);
    updatePuzzle(roomId, puzzleId, { hints: updatedHints });
  };

  /**
   * Configure la salle suivante
   */
  const setNextRoom = (roomId: string, nextRoomId: string | undefined) => {
    updateRoom(roomId, { nextRoomId });
  };

  /**
   * Sauvegarde le jeu
   */
  const handleSave = async () => {
    if (!title.trim()) {
      setError('Le titre est requis');
      return;
    }

    if (rooms.length === 0) {
      setError('Au moins une salle est requise');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const gameStructure: GameStructure = {
        startRoomId: rooms[0].id,
        timer: timer || undefined,
        rooms: rooms.map((room, index) => ({
          ...room,
          nextRoomId: index < rooms.length - 1 ? rooms[index + 1].id : undefined,
        })),
      };

      await gamesAPI.create({
        title,
        description,
        structure_json: gameStructure,
      });

      router.push('/create');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la création du jeu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Créer un Escape Game - EscapeLearn</title>
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-primary-700 dark:text-primary-400">
                EscapeLearn
              </Link>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <Link href="/create" className="text-primary-600 dark:text-primary-400">
                  ← Retour
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Créer un Escape Game
          </h1>

          {error && (
            <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {/* Informations générales */}
          <div className="card mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Informations générales
            </h2>
            <div className="space-y-4">
              <div>
                <label className="label-field">Titre *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-field"
                  placeholder="Titre de l'escape game"
                  required
                />
              </div>
              <div>
                <label className="label-field">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="input-field"
                  rows={3}
                  placeholder="Description de l'escape game"
                />
              </div>
              <div>
                <label className="label-field">Temps limite (en minutes, optionnel)</label>
                <input
                  type="number"
                  value={timer || ''}
                  onChange={(e) => setTimer(e.target.value ? parseInt(e.target.value) : undefined)}
                  className="input-field"
                  placeholder="30"
                  min={1}
                />
              </div>
            </div>
          </div>

          {/* Salles */}
          <div className="space-y-6 mb-6">
            {rooms.map((room, roomIndex) => (
              <div key={room.id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Salle {roomIndex + 1}
                  </h2>
                  {rooms.length > 1 && (
                    <button
                      onClick={() => removeRoom(room.id)}
                      className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                    >
                      Supprimer
                    </button>
                  )}
                </div>

                <div className="space-y-4 mb-4">
                  <div>
                    <label className="label-field">Nom de la salle</label>
                    <input
                      type="text"
                      value={room.name}
                      onChange={(e) => updateRoom(room.id, { name: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-field">Description</label>
                    <textarea
                      value={room.description}
                      onChange={(e) => updateRoom(room.id, { description: e.target.value })}
                      className="input-field"
                      rows={2}
                    />
                  </div>
                </div>

                {/* Énigmes */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Énigmes ({room.puzzles.length})
                    </h3>
                    <button
                      onClick={() => addPuzzle(room.id)}
                      className="btn-primary text-sm"
                    >
                      + Ajouter une énigme
                    </button>
                  </div>

                  <div className="space-y-4">
                    {room.puzzles.map((puzzle, puzzleIndex) => (
                      <div
                        key={puzzle.id}
                        className="border border-gray-200 dark:border-gray-700 p-4 rounded-lg bg-gray-50 dark:bg-gray-900"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            Énigme {puzzleIndex + 1}
                          </h4>
                          <button
                            onClick={() => removePuzzle(room.id, puzzle.id)}
                            className="text-red-600 dark:text-red-400 text-sm"
                          >
                            Supprimer
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="label-field">Type</label>
                            <select
                              value={puzzle.type}
                              onChange={(e) =>
                                updatePuzzle(room.id, puzzle.id, {
                                  type: e.target.value as Puzzle['type'],
                                })
                              }
                              className="input-field"
                            >
                              <option value="text">Texte</option>
                              <option value="code">Code</option>
                              <option value="image">Image</option>
                              <option value="video">Vidéo</option>
                              <option value="audio">Audio</option>
                            </select>
                          </div>

                          <div>
                            <label className="label-field">Question</label>
                            <textarea
                              value={puzzle.question}
                              onChange={(e) =>
                                updatePuzzle(room.id, puzzle.id, { question: e.target.value })
                              }
                              className="input-field"
                              rows={2}
                            />
                          </div>

                          <div>
                            <label className="label-field">Réponse</label>
                            <input
                              type="text"
                              value={puzzle.answer}
                              onChange={(e) =>
                                updatePuzzle(room.id, puzzle.id, { answer: e.target.value })
                              }
                              className="input-field"
                              placeholder="Réponse attendue"
                            />
                          </div>

                          {/* Indices */}
                          <div>
                            <label className="label-field">Indices ({puzzle.hints.length})</label>
                            <div className="space-y-2">
                              {puzzle.hints.map((hint, hintIndex) => (
                                <div key={hintIndex} className="flex gap-2">
                                  <input
                                    type="text"
                                    value={hint}
                                    onChange={(e) =>
                                      updateHint(room.id, puzzle.id, hintIndex, e.target.value)
                                    }
                                    className="input-field flex-1"
                                    placeholder={`Indice ${hintIndex + 1}`}
                                  />
                                  <button
                                    onClick={() => removeHint(room.id, puzzle.id, hintIndex)}
                                    className="text-red-600 dark:text-red-400 px-2"
                                  >
                                    ×
                                  </button>
                                </div>
                              ))}
                              <button
                                onClick={() => addHint(room.id, puzzle.id)}
                                className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                              >
                                + Ajouter un indice
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button onClick={addRoom} className="btn-primary">
              + Ajouter une salle
            </button>
            <button onClick={handleSave} disabled={loading} className="btn-primary bg-green-600 hover:bg-green-700">
              {loading ? 'Sauvegarde...' : '💾 Sauvegarder le jeu'}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

