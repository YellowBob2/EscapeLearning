import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from '../services/users.service';

/**
 * Contrôleur de gestion des utilisateurs
 * Gère les endpoints de récupération des utilisateurs
 */
@Controller('users')
@UseGuards(AuthGuard('jwt'))
export class UsersController {
  constructor(private usersService: UsersService) {}

  /**
   * GET /api/users
   * Récupère tous les utilisateurs (authentifié requis)
   */
  @Get()
  async findAll() {
    return await this.usersService.findAll();
  }

  /**
   * GET /api/users/me
   * Récupère l'utilisateur connecté
   */
  @Get('me')
  async getMe(@Request() req) {
    return {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      created_at: req.user.created_at,
    };
  }
}

