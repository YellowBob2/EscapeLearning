import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GamesController } from '../controllers/games.controller';
import { GamesService } from '../services/games.service';
import { Game } from '../entities/game.entity';

/**
 * Module de gestion des jeux
 */
@Module({
  imports: [TypeOrmModule.forFeature([Game])],
  controllers: [GamesController],
  providers: [GamesService],
  exports: [GamesService],
})
export class GamesModule {}

