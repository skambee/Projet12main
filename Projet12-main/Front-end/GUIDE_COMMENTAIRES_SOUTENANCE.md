# SportSee — Guide pour présenter le code pendant la soutenance

Les commentaires d’origine en anglais ont été traduits en français (JSDoc, commentaires React/SCSS et commentaires des modèles HTML). Les **noms techniques**, les mots-clés du langage et les annotations JSDoc comme `@param`/`@returns` restent volontairement inchangés. Trois précisions courtes ont été ajoutées près de `response.ok`, `response.data` et `finally`.

Les commentaires ajoutés directement aux fichiers source portent le repère **`SOUTENANCE · DIAPO …`**. Ils sont rédigés en français, au voisinage des lignes expliquées sur le PowerPoint. Ils sont purement pédagogiques : **le code exécutable de cette archive est identique à celui de `Projet12_SportSee_code_corrige_a_tester.zip`**.

> Pour retrouver rapidement un commentaire dans VS Code : ouvrez le dossier `Front-end`, utilisez **Ctrl + Maj + F**, cherchez `SOUTENANCE`, ou saisissez un nom de fichier avec **Ctrl + P**. Gardez les commentaires comme aide-mémoire ; inutile de tous les lire au jury.

| Diapo(s) | Ouvrir dans VS Code (depuis `Front-end`) | À montrer / expliquer |
|---|---|---|
| 3, 12 | `src/Router.jsx`, `src/pages/Profil/index.jsx` | Route `/profil/:userId` ; même page pour les profils 12 et 18. |
| 4 | `src/services/sportSeeApi.js`, `src/models/userData.js`, `src/hooks/useSportSeeData.js` | Séparation service → modèle → hook → composants. |
| 5 | `src/services/sportSeeApi.js` | `fetchJson`, `response.ok`, choix entre API et mocks, récupération et formatage. |
| 6 | `src/hooks/useSportSeeData.js` | `useState`, `useEffect`, `Promise.all`, erreurs, nettoyage via `ignore`. |
| 7 | `src/models/userData.js` | Normalisation `todayScore ?? score ?? 0`, ajout d'index aux séances. |
| 8 | `src/components/ChartAverageSessions/index.jsx`, `src/components/ChartPerformance/index.jsx`, `src/components/ChartGoal/index.jsx` | LineChart, RadarChart, PieChart et anneau de score. |
| 9 | `src/components/ChartActivity/index.jsx` | BarChart, date sur l'axe X, deux axes Y, barres et tooltip. |
| 10 | `src/config/api.js`, `src/services/sportSeeApi.js` | `REACT_APP_API_BASE_URL` et `REACT_APP_USE_MOCKED_DATA`. |
| 11 | `src/pages/Profil/index.jsx` | États de chargement et d'erreur ; les PropTypes/JSDoc restent dans les fichiers. |

## Parcours recommandé pour la démonstration du code (court)

1. Ouvrir **le résultat à l'écran**, puis passer de `/SportSee/profil/12` à `/SportSee/profil/18`.
2. Dans VS Code, ouvrir `src/services/sportSeeApi.js` : montrer comment une source de données est sélectionnée.
3. Ouvrir `src/hooks/useSportSeeData.js` : surligner `Promise.all` et expliquer les quatre ressources.
4. Ouvrir `src/models/userData.js` : présenter la normalisation des scores.
5. Terminer par `src/components/ChartActivity/index.jsx` : illustrer la transformation des données en barres.

## Réponses simples aux questions fréquentes

- **Pourquoi `Promise.all` ?** Pour demander les quatre ressources en parallèle et attendre qu'elles soient toutes prêtes. Si une seule échoue, le `catch` reçoit l'erreur.
- **Pourquoi `ignore` ?** Pour éviter qu'une ancienne requête mette à jour l'écran après le changement de profil. Ce mécanisme n'annule pas la requête réseau.
- **Pourquoi `??` ?** Pour conserver une valeur égale à `0`, tout en gérant `null` et `undefined` et les deux noms de champs possibles (`todayScore` ou `score`).
- **Pourquoi deux axes Y pour l'activité ?** Les poids sont en kilogrammes et les dépenses en kilocalories : leurs échelles sont différentes.
- **Pourquoi un service et des modèles ?** Pour centraliser l'accès aux données et simplifier les composants React.
- **Pourquoi le mode mock ?** Pour développer et montrer le front avec des données locales même si l'API n'est pas disponible.

## Attention avant la soutenance

La création de ce guide et l'ajout des commentaires **ne constituent pas un test de fonctionnement**. Reprenez la checklist de `Audit_Projet12_SportSee_avant_soutenance.md` : installation npm, profils 12/18, score, mode API/mock, résolution 1024 × 780, `npm run build` et `npm run docs`.
