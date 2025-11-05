import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { Game } from './game.entity';
import { Result } from './result.entity';
import { UserRole } from '../types';

/**
 * Entité User représentant un utilisateur de l'application
 */
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password_hash: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.PLAYER,
  })
  role: UserRole;

  @CreateDateColumn()
  created_at: Date;

  // Relations
  @OneToMany(() => Game, (game) => game.author)
  games_created: Game[];

  @OneToMany(() => Result, (result) => result.player)
  games_played: Result[];
}

