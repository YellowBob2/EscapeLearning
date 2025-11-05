import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GamesService } from '../services/games.service';
import { Game } from '../entities/game.entity';

/**
 * Contrôleur de gestion des jeux
 * Gère les endpoints CRUD pour les jeux
 */
@Controller('games')
export class GamesController {
  constructor(private gamesService: GamesService) {}

  /**
   * GET /api/games
   * Récupère tous les jeux (public)
   */
  @Get()
  async findAll() {
    return await this.gamesService.findAll();
  }

  /**
   * GET /api/games/:id
   * Récupère un jeu par son ID (public)
   */
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.gamesService.findById(id);
  }

  /**
   * GET /api/games/author/my
   * Récupère les jeux de l'utilisateur connecté
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('author/my')
  async findMyGames(@Request() req) {
    return await this.gamesService.findByAuthor(req.user.id);
  }

  /**
   * POST /api/games
   * Crée un nouveau jeu (authentifié requis)
   */
  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Body() gameData: Partial<Game>, @Request() req) {
    return await this.gamesService.create({
      ...gameData,
      author_id: req.user.id,
    });
  }

  /**
   * POST /api/games/example
   * Crée un jeu d'exemple (authentifié requis)
   */
  @UseGuards(AuthGuard('jwt'))
  @Post('example')
  async createExample(@Request() req) {
    return await this.gamesService.createExampleGame(req.user.id);
  }

  /**
   * PUT /api/games/:id
   * Met à jour un jeu (seulement par son auteur)
   */
  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  async update(@Param('id') id: string, @Body() gameData: Partial<Game>, @Request() req) {
    return await this.gamesService.update(id, req.user.id, gameData);
  }

  /**
   * DELETE /api/games/:id
   * Supprime un jeu (seulement par son auteur)
   */
  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async delete(@Param('id') id: string, @Request() req) {
    await this.gamesService.delete(id, req.user.id);
    return { message: 'Jeu supprimé avec succès' };
  }
}

