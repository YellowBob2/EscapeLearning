import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from '../entities/game.entity';
import { GameStructure } from '../types';

/**
 * Service de gestion des jeux
 * Gère les opérations CRUD sur les jeux
 */
@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private gamesRepository: Repository<Game>,
  ) {}

  /**
   * Crée un nouveau jeu
   */
  async create(gameData: Partial<Game>): Promise<Game> {
    const game = this.gamesRepository.create(gameData);
    return await this.gamesRepository.save(game);
  }

  /**
   * Récupère tous les jeux
   */
  async findAll(): Promise<Game[]> {
    return await this.gamesRepository.find({
      relations: ['author'],
      order: { created_at: 'DESC' },
    });
  }

  /**
   * Récupère un jeu par son ID
   */
  async findById(id: string): Promise<Game> {
    const game = await this.gamesRepository.findOne({
      where: { id },
      relations: ['author'],
    });
    if (!game) {
      throw new NotFoundException(`Jeu avec l'ID ${id} introuvable`);
    }
    return game;
  }

  /**
   * Récupère les jeux créés par un utilisateur
   */
  async findByAuthor(authorId: string): Promise<Game[]> {
    return await this.gamesRepository.find({
      where: { author_id: authorId },
      relations: ['author'],
      order: { created_at: 'DESC' },
    });
  }

  /**
   * Met à jour un jeu (seulement par son auteur)
   */
  async update(id: string, userId: string, gameData: Partial<Game>): Promise<Game> {
    const game = await this.findById(id);
    if (game.author_id !== userId) {
      throw new UnauthorizedException('Vous ne pouvez modifier que vos propres jeux');
    }
    await this.gamesRepository.update(id, gameData);
    return await this.findById(id);
  }

  /**
   * Supprime un jeu (seulement par son auteur)
   */
  async delete(id: string, userId: string): Promise<void> {
    const game = await this.findById(id);
    if (game.author_id !== userId) {
      throw new UnauthorizedException('Vous ne pouvez supprimer que vos propres jeux');
    }
    await this.gamesRepository.delete(id);
  }

  /**
   * Crée un exemple de jeu pour les tests
   */
  async createExampleGame(authorId: string): Promise<Game> {
    const exampleStructure: GameStructure = {
      startRoomId: 'room1',
      timer: 30,
      rooms: [
        {
          id: 'room1',
          name: 'Salle d\'introduction',
          description: 'Bienvenue dans votre première escape room !',
          puzzles: [
            {
              id: 'puzzle1',
              type: 'text',
              question: 'Quelle est la réponse à la grande question sur la vie, l\'univers et le reste ?',
              answer: '42',
              hints: ['Pensez à un célèbre livre de science-fiction'],
            },
          ],
          nextRoomId: 'room2',
        },
        {
          id: 'room2',
          name: 'Salle finale',
          description: 'Félicitations, vous avez presque terminé !',
          puzzles: [
            {
              id: 'puzzle2',
              type: 'code',
              question: 'Trouvez le code secret à 4 chiffres',
              answer: '2024',
              hints: ['L\'année actuelle'],
            },
          ],
        },
      ],
    };

    return await this.create({
      title: 'Exemple Escape Game',
      description: 'Un exemple d\'escape game pour tester la plateforme',
      author_id: authorId,
      structure_json: exampleStructure,
    });
  }
}

