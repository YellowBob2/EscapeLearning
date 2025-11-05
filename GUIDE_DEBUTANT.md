# 📚 Guide pour Débutants - EscapeLearn

Ce guide est destiné à toute personne souhaitant contribuer au projet EscapeLearn sans avoir de connaissances approfondies en développement web.

## 🎯 Introduction

Si vous êtes ici, c'est probablement que vous souhaitez comprendre ou modifier le code d'EscapeLearn. Pas de panique ! Ce guide vous expliquera tout de manière simple.

## 📖 Concepts de Base

### Qu'est-ce qu'une application web ?

Une application web est un programme qui fonctionne dans votre navigateur (Chrome, Firefox, etc.). EscapeLearn est composé de deux parties :

1. **Frontend** (ce que vous voyez) : Les pages web, les boutons, les formulaires
2. **Backend** (ce qui fonctionne en arrière-plan) : La base de données, les calculs, la logique

### Comment ça fonctionne ?

Imaginez un restaurant :
- Le **Frontend** = La salle de restaurant (où vous êtes, le menu, les serveurs)
- Le **Backend** = La cuisine (où la nourriture est préparée, les recettes stockées)

Quand vous cliquez sur "Jouer" :
1. Le frontend envoie une demande au backend : "Je veux jouer à ce jeu"
2. Le backend va chercher les informations dans la base de données
3. Le backend renvoie les données au frontend
4. Le frontend affiche le jeu à l'écran

## 🗂️ Structure du Projet

### Dossiers Importants

```
EscapeLearning/
├── frontend/          ← Ce que l'utilisateur voit
│   ├── pages/         ← Les différentes pages (accueil, jeu, etc.)
│   ├── components/    ← Petits morceaux réutilisables (boutons, cartes)
│   └── lib/           ← Utilitaires (connexion API, stockage)
├── backend/           ← Ce qui fonctionne en arrière-plan
│   └── src/
│       ├── controllers/ ← Points d'entrée (comme des réceptionnistes)
│       ├── services/    ← La logique métier (comme les chefs)
│       └── entities/    ← Les modèles de données (comme les recettes)
└── shared/            ← Types partagés entre front et back
```

## 🔧 Modifier le Code - Guide Pas à Pas

### 1. Changer le Texte d'un Bouton

**Où chercher ?**
- Frontend → `frontend/pages/` → Choisir la page concernée

**Exemple :** Changer "Jouer" en "Commencer"

1. Ouvrir `frontend/pages/play.tsx`
2. Chercher `Jouer` (Ctrl+F ou Cmd+F)
3. Remplacer par `Commencer`
4. Sauvegarder

**Résultat :** Le bouton affichera "Commencer" au lieu de "Jouer"

### 2. Changer les Couleurs

**Où chercher ?**
- Frontend → `frontend/styles/globals.css` ou directement dans les fichiers `.tsx`

**Exemple :** Changer la couleur primaire (bleue) en vert

1. Ouvrir `frontend/tailwind.config.js`
2. Chercher les couleurs `primary`
3. Modifier les valeurs hexadécimales (ex: `#0284c7` → `#22c55e`)

**Couleurs :**
- Format : `#RRGGBB` (Rouge, Vert, Bleu)
- Exemple : `#FF0000` = Rouge pur, `#00FF00` = Vert pur

### 3. Ajouter un Nouveau Texte

**Où chercher ?**
- Dans la page concernée, chercher un texte similaire

**Exemple :** Ajouter un message de bienvenue

1. Ouvrir `frontend/pages/index.tsx`
2. Chercher une section où ajouter le texte
3. Ajouter :
```tsx
<p className="text-gray-600 dark:text-gray-400">
  Bienvenue sur EscapeLearn !
</p>
```

### 4. Modifier un Formulaire

**Où chercher ?**
- Frontend → `frontend/pages/auth/` pour les formulaires de connexion
- Frontend → `frontend/pages/game/create.tsx` pour le formulaire de création

**Exemple :** Ajouter un champ dans le formulaire d'inscription

1. Ouvrir `frontend/pages/auth/register.tsx`
2. Chercher où sont les autres champs (ex: "Email")
3. Ajouter un nouveau champ :
```tsx
<div>
  <label className="label-field">Votre nouveau champ</label>
  <input
    type="text"
    value={nouvelleValeur}
    onChange={(e) => setNouvelleValeur(e.target.value)}
    className="input-field"
    placeholder="Saisissez quelque chose..."
  />
</div>
```

### 5. Modifier la Logique de Jeu

**Où chercher ?**
- Frontend → `frontend/pages/game/play/[id].tsx` pour le moteur de jeu

**Exemple :** Changer le système de score

1. Ouvrir `frontend/pages/game/play/[id].tsx`
2. Chercher `setScore(score + 10)` (donne 10 points)
3. Changer en `setScore(score + 20)` (donnera 20 points)

### 6. Ajouter une Nouvelle Page

**Où chercher ?**
- Frontend → `frontend/pages/`

**Exemple :** Créer une page "À propos"

1. Créer un fichier `frontend/pages/about.tsx`
2. Copier la structure d'une page existante :
```tsx
import Head from 'next/head';

export default function About() {
  return (
    <>
      <Head>
        <title>À propos - EscapeLearn</title>
      </Head>
      <main>
        <h1>À propos</h1>
        <p>Votre contenu ici...</p>
      </main>
    </>
  );
}
```

3. Ajouter un lien dans la navigation (ex: `frontend/pages/index.tsx`)

## 🎨 Classes CSS Utiles (Tailwind)

Le projet utilise Tailwind CSS. Voici les classes les plus utiles :

### Couleurs
- `text-gray-600` : Texte gris
- `bg-primary-600` : Fond bleu primaire
- `text-red-600` : Texte rouge
- `bg-white dark:bg-gray-800` : Fond blanc (clair) / gris foncé (sombre)

### Espacement
- `p-4` : Padding (espacement interne) de 1rem
- `m-4` : Margin (espacement externe) de 1rem
- `gap-4` : Espacement entre éléments flex

### Taille
- `text-sm` : Petit texte
- `text-lg` : Grand texte
- `text-xl` : Très grand texte
- `w-full` : Largeur 100%
- `h-10` : Hauteur de 2.5rem

### Disposition
- `flex` : Disposition flexible
- `grid` : Grille
- `hidden` : Caché
- `block` : Bloc

### Classes Prédéfinies du Projet
- `.btn-primary` : Bouton principal (bleu)
- `.input-field` : Champ de saisie
- `.label-field` : Label de formulaire
- `.card` : Carte avec bordure et ombre

## 🔍 Comment Trouver un Fichier

### Si vous cherchez à modifier...

**Une page visible :**
- `frontend/pages/` → Nom de la page

**Un bouton ou composant :**
- `frontend/components/` → Nom du composant
- Ou dans la page qui l'utilise

**La logique de connexion :**
- `frontend/lib/api.ts` → Fonctions API
- `backend/src/controllers/auth.controller.ts` → Endpoints d'authentification

**La base de données :**
- `backend/src/entities/` → Modèles de données
- `backend/src/services/` → Logique métier

## 🐛 Débogage Simple

### Le site ne se charge pas ?

1. Vérifier que le backend tourne (`npm run start:dev` dans `backend/`)
2. Vérifier que le frontend tourne (`npm run dev` dans `frontend/`)
3. Vérifier la console du navigateur (F12 → Console)

### Une erreur apparaît ?

1. Lire le message d'erreur dans la console (F12)
2. Chercher le fichier mentionné dans l'erreur
3. Vérifier la ligne indiquée
4. Chercher des erreurs de syntaxe (guillemets manquants, parenthèses, etc.)

### Les modifications ne s'affichent pas ?

1. Actualiser la page (F5 ou Ctrl+R)
2. Vérifier que vous avez sauvegardé le fichier
3. Vérifier que le serveur de développement tourne toujours

## 📝 Vocabulaire Technique Simplifié

- **Component** : Un morceau de code réutilisable (comme un bouton)
- **Page** : Une page complète du site web
- **State** : Les données qui changent (comme un score, un texte saisi)
- **Props** : Des données passées d'un composant à un autre
- **API** : Un moyen de communication entre frontend et backend
- **Endpoint** : Une adresse URL spécifique pour une fonctionnalité
- **Database** : La base de données (comme un fichier Excel géant)
- **TypeScript** : JavaScript avec des types (pour éviter les erreurs)

## 🚀 Commandes Essentielles

```bash
# Démarrer le backend
cd backend
npm run start:dev

# Démarrer le frontend (dans un autre terminal)
cd frontend
npm run dev

# Installer des dépendances manquantes
npm install
```

## 💡 Conseils pour Débuter

1. **Commencez petit** : Modifiez d'abord des textes simples
2. **Testez souvent** : Vérifiez que vos modifications fonctionnent
3. **Utilisez Ctrl+Z** : Pour annuler si quelque chose ne va pas
4. **Sauvegardez régulièrement** : Ctrl+S est votre ami
5. **Lisez les commentaires** : Le code contient des explications
6. **Ne paniquez pas** : Si ça casse, vous pouvez toujours revenir en arrière avec Git

## 🆘 Besoin d'Aide ?

- Regardez les fichiers similaires pour comprendre la structure
- Lisez les commentaires dans le code (lignes commençant par `//` ou `/* */`)
- Consultez la documentation officielle :
  - [Next.js](https://nextjs.org/docs)
  - [React](https://react.dev)
  - [Tailwind CSS](https://tailwindcss.com/docs)

## 📚 Prochaines Étapes

Une fois que vous êtes à l'aise avec les modifications simples :

1. Apprenez les bases de JavaScript/TypeScript
2. Comprenez comment React fonctionne (components, state, props)
3. Explorez les APIs et comment elles communiquent
4. Découvrez la base de données et comment les données sont stockées

**Rappelez-vous :** Tout le monde a commencé quelque part. N'hésitez pas à expérimenter et à apprendre en faisant !

---

*Ce guide est vivant et sera amélioré au fil du temps. N'hésitez pas à suggérer des améliorations !*

