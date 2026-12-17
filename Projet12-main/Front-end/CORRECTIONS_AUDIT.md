# Modifications prudentes après audit — Projet 12 SportSee

- `src/components/ChartGoal/index.jsx` : remplacement de la jauge `RadialBarChart` (`innerRadius="0%"`, `outerRadius="0%"`) par un `PieChart` avec deux secteurs dont la somme vaut 1. Le score de 0,12 doit former 12 % du cercle et celui de 0,30 doit former 30 %. Un arrondi rend le pourcentage plus lisible.
- `src/pages/Profil/index.jsx` : corrections des libellés « Félicitations » et « Protéines ».
- `src/pages/Settings/index.jsx` : correction du commentaire JSDoc.
- `package.json` : la propriété `homepage` pointait vers un compte GitHub tiers ; elle utilise désormais uniquement le chemin de base local `/SportSee/`. Ce projet n’a pas été déployé.

L'archive initiale reste inchangée. **Important :** l'installation de dépendances et la compilation React n'ont pas pu être terminées dans l'environnement d'analyse (pas d'accès au registre npm). Une vérification finale sur Windows est donc requise : `npm ci`, `npm run build`, `npm run docs`, puis tester les utilisateurs 12 et 18 en mode API et mock, ainsi qu'à 1024×780.
