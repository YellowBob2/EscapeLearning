# 📝 Changelog

Tous les changements notables de ce projet seront documentés dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [Unreleased]

### 🎨 Améliorations UI/UX
- Ajout du dark mode complet avec toggle
- Amélioration du centrage et de l'alignement des éléments
- Correction des problèmes de contraste (texte blanc sur blanc)
- Amélioration de la responsivité mobile
- Ajout de classes CSS réutilisables

### ✨ Nouvelles Fonctionnalités
- Éditeur de jeu complet avec création de salles et énigmes
- Moteur de jeu fonctionnel avec navigation entre salles
- Système de score et timer
- Système d'indices avec pénalité
- Feedback visuel pour les réponses
- Progression visuelle du jeu

### 🔧 Corrections Techniques
- Correction des problèmes de compilation TypeScript
- Résolution des imports depuis le dossier shared
- Configuration correcte du mode développement (ts-node-dev)
- Amélioration de la gestion d'état avec Zustand

### 📚 Documentation
- Ajout du guide pour débutants (GUIDE_DEBUTANT.md)
- Ajout du prompt de gamification (PROMPT_GAMIFICATION.md)
- Mise à jour du README avec toutes les fonctionnalités
- Ajout du guide de contribution (CONTRIBUTING.md)
- Amélioration du .gitignore

## [1.0.0] - 2024-11-05

### ✨ Fonctionnalités Initiales
- Authentification complète (inscription, connexion, JWT)
- CRUD utilisateurs
- CRUD jeux
- Page d'accueil avec navigation
- Pages de création et de jeu de base
- Support de PostgreSQL avec Docker
- Architecture modulaire NestJS
- Frontend Next.js avec TypeScript
- Dark mode basique

### 📦 Infrastructure
- Configuration Docker pour PostgreSQL
- Variables d'environnement configurées
- Structure de projet organisée
- Documentation de base

---

## Format des Entrées

### Types de Changements
- `Added` : Nouvelles fonctionnalités
- `Changed` : Changements dans les fonctionnalités existantes
- `Deprecated` : Fonctionnalités qui seront bientôt supprimées
- `Removed` : Fonctionnalités supprimées
- `Fixed` : Corrections de bugs
- `Security` : Corrections de vulnérabilités

