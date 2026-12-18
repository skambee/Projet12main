# SportSee — Front-end

Application React pour visualiser le tableau de bord sportif des utilisateurs
12 et 18. Les graphiques sont construits avec Recharts.

## Démarrage

Depuis ce dossier, avec Node.js 18 ou 20 et npm :

```bash
npm ci
npm start
```

L'application est accessible sur [le profil 12](http://localhost:3001/SportSee/profil/12)
et [le profil 18](http://localhost:3001/SportSee/profil/18).

Par défaut, le back-end doit être lancé sur le port 3000.
La procédure complète d'installation figure dans le README à la racine du projet.

## Configuration des données

Copier `.env.example` vers `.env` pour personnaliser les paramètres :

- `REACT_APP_API_BASE_URL` : adresse de l'API (par défaut `http://localhost:3000`).
- `REACT_APP_USE_MOCKED_DATA` : `true` pour utiliser les fichiers de
  `public/mocked-data`, `false` pour utiliser l'API.

Redémarrer le serveur de développement après toute modification.

## Architecture

- `src/services/sportSeeApi.js` : classe de modélisation `SportSeeApi`.
  Elle est instanciée avec un identifiant utilisateur, récupère les quatre
  ressources et normalise leur structure indépendamment de la source.
- `src/hooks/useSportSeeData.js` : chargement parallèle des ressources et
  gestion des états de chargement et d'erreur.
- `src/pages/Profil` : présentation du profil et transmission des données
  aux composants.
- `src/components` : graphiques, cartes nutritionnelles et navigation.

## Commandes

```bash
npm run build
npm run docs
npm test -- --watchAll=false
```

La documentation JSDoc est générée dans le dossier `docs`.
