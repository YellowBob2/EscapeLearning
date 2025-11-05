# 🎮 EscapeLearn

Plateforme web interactive pour créer et jouer à des escape games pédagogiques.

## 📋 Description

EscapeLearn est une application full-stack permettant aux enseignants et formateurs de créer des escape games éducatifs interactifs. Les étudiants peuvent y jouer, et les résultats sont enregistrés pour analyse.

## 🚀 Technologies

### Frontend
- **Next.js 14** (React) - Framework web moderne
- **TypeScript** - Langage de programmation typé
- **Tailwind CSS** - Framework CSS utilitaire
- **Zustand** - Gestion d'état légère
- **Axios** - Requêtes HTTP

### Backend
- **NestJS** (Node.js) - Framework backend robuste
- **TypeScript** - Langage de programmation typé
- **PostgreSQL** - Base de données relationnelle (via TypeORM)
- **JWT** - Authentification sécurisée
- **bcrypt** - Hashage des mots de passe

## 📁 Structure du Projet

```
escapelearn/
├── frontend/          # Application Next.js
│   ├── components/    # Composants React réutilisables
│   ├── pages/         # Pages Next.js (routing)
│   │   ├── game/      # Pages de jeu (création, jouer)
│   │   └── auth/      # Pages d'authentification
│   ├── lib/           # Utilitaires (API, store)
│   ├── hooks/         # Hooks React personnalisés
│   └── styles/        # Styles globaux
├── backend/           # API NestJS
│   └── src/
│       ├── modules/    # Modules NestJS
│       ├── controllers/# Contrôleurs (endpoints)
│       ├── services/  # Logique métier
│       ├── entities/  # Modèles de données
│       └── main.ts    # Point d'entrée
├── shared/            # Types partagés
│   └── types.ts       # Interfaces TypeScript
├── docker-compose.yml # Configuration Docker
└── README.md
```

## 🛠️ Installation

### Prérequis

- Node.js 18+ et npm
- PostgreSQL 15+ (ou Docker)
- Git

### Étapes d'installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd EscapeLearning
   ```

2. **Installer les dépendances du backend**
   ```bash
   cd backend
   npm install
   ```

3. **Installer les dépendances du frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configurer la base de données**

   Option A : Avec Docker (recommandé)
   ```bash
   docker-compose up -d
   ```

   Option B : PostgreSQL local
   - Créer une base de données nommée `escapelearn`
   - Modifier les variables d'environnement si nécessaire

5. **Configurer les variables d'environnement**

   Backend (`backend/.env`):
   ```env
   PORT=4000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_NAME=escapelearn
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   ```

   Frontend (`frontend/.env.local`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000/api
   ```

## 🚀 Lancement

### Développement

**Terminal 1 - Backend**
```bash
cd backend
npm run start:dev
```
Le backend sera accessible sur `http://localhost:4000`

**Terminal 2 - Frontend**
```bash
cd frontend
npm run dev
```
Le frontend sera accessible sur `http://localhost:3000`

### Production

**Backend**
```bash
cd backend
npm run build
npm run start:prod
```

**Frontend**
```bash
cd frontend
npm run build
npm start
```

## 📡 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur (authentifié)

### Utilisateurs
- `GET /api/users` - Liste des utilisateurs (authentifié)
- `GET /api/users/me` - Utilisateur connecté

### Jeux
- `GET /api/games` - Liste de tous les jeux (public)
- `GET /api/games/:id` - Détails d'un jeu (public)
- `GET /api/games/author/my` - Mes jeux (authentifié)
- `POST /api/games` - Créer un jeu (authentifié)
- `POST /api/games/example` - Créer un jeu d'exemple (authentifié)
- `PUT /api/games/:id` - Modifier un jeu (auteur uniquement)
- `DELETE /api/games/:id` - Supprimer un jeu (auteur uniquement)

## 🎯 Fonctionnalités

### ✅ Implémentées
- [x] Authentification (inscription, connexion, JWT)
- [x] CRUD utilisateurs
- [x] CRUD jeux
- [x] Éditeur de jeu avec salles et énigmes
- [x] Moteur de jeu complet
- [x] Navigation entre salles
- [x] Système de score et timer
- [x] Indices avec pénalité
- [x] Dark mode
- [x] Page d'accueil avec navigation
- [x] Design responsive

### 🔄 À venir
- [ ] Éditeur drag & drop avancé
- [ ] Support médias (images, vidéos, audio)
- [ ] Suivi des résultats et statistiques
- [ ] Support multi-joueurs
- [ ] Leaderboards
- [ ] Export de données
- [ ] Animations et effets visuels
- [ ] Musique d'ambiance
- [ ] Système de narration/storytelling

## 📝 Modèles de Données

### User
- `id`, `name`, `email`, `role`, `password_hash`, `created_at`

### Game
- `id`, `title`, `description`, `author_id`, `structure_json`, `created_at`

### Result
- `id`, `player_id`, `game_id`, `score`, `time_spent`, `completed`, `date`

## 🔒 Sécurité

- Mots de passe hashés avec bcrypt
- Authentification JWT
- Validation des données (class-validator)
- CORS configuré
- HTTPS requis en production

## 📚 Documentation

### Structure d'un jeu (GameStructure)

```typescript
{
  startRoomId: string;
  timer?: number; // en minutes
  rooms: [
    {
      id: string;
      name: string;
      description: string;
      puzzles: [
        {
          id: string;
          type: 'text' | 'code' | 'image' | 'video' | 'audio';
          question: string;
          answer: string;
          hints: string[];
          media_url?: string;
          dependencies?: string[];
        }
      ];
      nextRoomId?: string;
    }
  ];
}
```

## 🧪 Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

MIT License

## 👥 Auteurs

Développé selon les spécifications du projet EscapeLearn.

## 📖 Documentation Complémentaire

- [Guide pour Débutants](./GUIDE_DEBUTANT.md) - Documentation pour les non-développeurs
- [Prompt de Gamification](./PROMPT_GAMIFICATION.md) - Suggestions pour améliorer l'expérience de jeu
- [Corrections Backend](./BACKEND_FIX.md) - Notes techniques sur les corrections apportées
- [Setup Docker](./DOCKER_SETUP.md) - Guide d'installation Docker

---

**Note** : Ce projet est en phase MVP. Les fonctionnalités avancées seront ajoutées progressivement.
