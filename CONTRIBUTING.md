# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à EscapeLearn ! Ce guide vous aidera à contribuer efficacement.

## 📋 Avant de Commencer

1. **Lisez le README** : Familiarisez-vous avec le projet
2. **Consultez le Guide Débutant** : Si vous êtes nouveau en développement
3. **Vérifiez les issues** : Voir s'il y a des tâches assignées ou des bugs connus

## 🔀 Workflow Git

### 1. Fork et Clone

```bash
# Fork le projet sur GitHub, puis :
git clone https://github.com/VOTRE-USERNAME/EscapeLearning.git
cd EscapeLearning
```

### 2. Créer une Branche

```bash
# Toujours créer une branche pour vos modifications
git checkout -b feature/ma-nouvelle-fonctionnalite
# ou
git checkout -b fix/correction-bug
```

### 3. Faire des Commits

```bash
# Commits clairs et descriptifs
git add .
git commit -m "feat: Ajout de la fonctionnalité X"
# ou
git commit -m "fix: Correction du bug Y"
```

**Conventions de commit :**
- `feat:` : Nouvelle fonctionnalité
- `fix:` : Correction de bug
- `docs:` : Documentation
- `style:` : Formatage, style (pas de changement de code)
- `refactor:` : Refactorisation
- `test:` : Ajout/modification de tests
- `chore:` : Tâches de maintenance

### 4. Push et Pull Request

```bash
git push origin feature/ma-nouvelle-fonctionnalite
```

Puis créer une Pull Request sur GitHub avec :
- Description claire de ce qui a été fait
- Screenshots si applicable
- Référence aux issues concernées

## 📝 Standards de Code

### TypeScript

- Utiliser TypeScript partout
- Typer toutes les fonctions et variables
- Éviter `any` autant que possible

### Formatage

- Utiliser Prettier pour le formatage
- Respecter les règles ESLint

### Nommage

- Variables : `camelCase` (ex: `userName`)
- Composants : `PascalCase` (ex: `UserProfile`)
- Fichiers : `kebab-case` (ex: `user-profile.tsx`)
- Constantes : `UPPER_SNAKE_CASE` (ex: `MAX_SCORE`)

## 🧪 Tests

Avant de soumettre :

1. **Tester manuellement** : Vérifier que tout fonctionne
2. **Vérifier les erreurs** : Pas d'erreurs dans la console
3. **Tester sur différents navigateurs** : Chrome, Firefox, Safari

## 📚 Structure des Fichiers

- Un fichier = Une responsabilité
- Composants réutilisables dans `/components`
- Utilitaires dans `/lib`
- Types partagés dans `/shared`

## 🐛 Signaler un Bug

1. Vérifier que le bug n'existe pas déjà dans les issues
2. Créer une issue avec :
   - Description claire
   - Étapes pour reproduire
   - Comportement attendu vs. comportement actuel
   - Screenshots si applicable
   - Environnement (OS, navigateur, version)

## ✨ Proposer une Fonctionnalité

1. Créer une issue avec le label "enhancement"
2. Décrire la fonctionnalité en détail
3. Expliquer pourquoi elle serait utile
4. Attendre la discussion avant d'implémenter

## 📖 Documentation

- Mettre à jour la documentation si nécessaire
- Ajouter des commentaires pour le code complexe
- Documenter les nouvelles API

## ✅ Checklist avant Pull Request

- [ ] Code testé et fonctionnel
- [ ] Pas d'erreurs de linting
- [ ] Documentation mise à jour
- [ ] Commits clairs et bien formatés
- [ ] Pull Request décrite avec clarté

## 🎯 Priorités

1. **Bugs critiques** : Sécurité, crash, données corrompues
2. **Bugs majeurs** : Fonctionnalités cassées
3. **Améliorations** : Nouvelle fonctionnalité, optimisation
4. **Cosmétique** : Style, texte, UI mineure

## 💬 Communication

- Être respectueux et constructif
- Poser des questions si besoin
- Accepter les critiques constructives
- Contribuer à l'amélioration du projet

Merci de votre contribution ! 🎉

