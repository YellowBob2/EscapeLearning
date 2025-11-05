import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Result } from './result.entity';
import { GameStructure } from '../types';

/**
 * Entité Game représentant un escape game créé
 */
@Entity('games')
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'uuid' })
  author_id: string;

  @ManyToOne(() => User, (user) => user.games_created)
  @JoinColumn({ name: 'author_id' })
  author: User;

  @Column({ type: 'jsonb' })
  structure_json: GameStructure;

  @CreateDateColumn()
  created_at: Date;

  // Relations
  @OneToMany(() => Result, (result) => result.game)
  results: Result[];
}

