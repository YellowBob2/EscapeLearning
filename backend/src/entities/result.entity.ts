import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Game } from './game.entity';

/**
 * Entité Result représentant les résultats d'un joueur pour un jeu
 */
@Entity('results')
export class Result {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  player_id: string;

  @Column({ type: 'uuid' })
  game_id: string;

  @Column({ type: 'int', default: 0 })
  score: number;

  @Column({ type: 'int', default: 0 })
  time_spent: number; // en secondes

  @Column({ type: 'boolean', default: false })
  completed: boolean;

  @ManyToOne(() => User, (user) => user.games_played)
  @JoinColumn({ name: 'player_id' })
  player: User;

  @ManyToOne(() => Game, (game) => game.results)
  @JoinColumn({ name: 'game_id' })
  game: Game;

  @CreateDateColumn()
  date: Date;
}

