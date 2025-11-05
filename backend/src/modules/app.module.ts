import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth.module';
import { UsersModule } from './users.module';
import { GamesModule } from './games.module';
import { User } from '../entities/user.entity';
import { Game } from '../entities/game.entity';
import { Result } from '../entities/result.entity';

/**
 * Module principal de l'application
 * Configure tous les modules et la connexion à la base de données
 */
@Module({
  imports: [
    // Configuration des variables d'environnement
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // Configuration de la base de données PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'escapelearn',
      entities: [User, Game, Result],
      synchronize: process.env.NODE_ENV !== 'production', // true en dev, false en prod
      logging: process.env.NODE_ENV === 'development',
    }),
    // Modules de l'application
    AuthModule,
    UsersModule,
    GamesModule,
  ],
})
export class AppModule {}

