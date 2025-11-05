// Types partagés entre frontend et backend

export enum UserRole {
  CREATOR = 'creator',
  PLAYER = 'player',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password_hash?: string;
  created_at: Date;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  author_id: string;
  structure_json: GameStructure;
  created_at: Date;
  author?: Omit<User, 'password_hash'>; // Relation optionnelle depuis le backend
}

export interface GameStructure {
  rooms: Room[];
  startRoomId: string;
  timer?: number; // en minutes
}

export interface Room {
  id: string;
  name: string;
  description: string;
  puzzles: Puzzle[];
  nextRoomId?: string;
}

export interface Puzzle {
  id: string;
  type: 'text' | 'code' | 'image' | 'video' | 'audio';
  question: string;
  answer: string;
  hints: string[];
  media_url?: string;
  dependencies?: string[]; // IDs des puzzles requis avant
}

export interface Result {
  id: string;
  player_id: string;
  game_id: string;
  score: number;
  time_spent: number; // en secondes
  completed: boolean;
  date: Date;
}

export interface AuthResponse {
  user: Omit<User, 'password_hash'>;
  token: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

