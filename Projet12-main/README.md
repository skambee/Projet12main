# SportSee - Projet 12 OpenClassrooms

SportSee est une application React qui affiche le profil sportif d'un utilisateur à partir d'une API Node.js locale.  
Ce README explique comment installer le projet, lancer le back-end, lancer le front-end et accéder au site dans le navigateur.

---

## 1. Prérequis

Avant de commencer, installez :

- **Node.js** version 18 ou 20 recommandée ;
- **npm** version 8 ou supérieure ;
- un terminal : PowerShell, Terminal macOS, Git Bash ou terminal VS Code.

Pour vérifier les versions installées :

```bash
node -v
npm -v
```

---

## 2. Structure du projet

Le projet contient deux parties :

```txt
Projet12-main/
├── Back-end/    # API Node.js locale
└── Front-end/   # Application React SportSee
```

Les deux dossiers doivent être installés et lancés séparément.

---

## 3. Installation du back-end

Depuis la racine du projet :

```bash
cd Back-end
npm ci
```

Si `npm ci` ne fonctionne pas sur votre machine, utilisez :

```bash
npm install
```

---

## 4. Lancement du back-end

Toujours dans le dossier `Back-end` :

```bash
npm start
```

Le back-end démarre sur le port **3000**.

Vous pouvez vérifier qu'il fonctionne en ouvrant cette URL dans le navigateur :

```txt
http://localhost:3000/user/12
```

Si une réponse JSON s'affiche, l'API fonctionne correctement.

---

## 5. Installation du front-end

Ouvrez un **deuxième terminal**, puis allez dans le dossier `Front-end` :

```bash
cd Front-end
npm ci
```

Si vous êtes encore dans le dossier `Back-end`, utilisez plutôt :

```bash
cd ../Front-end
npm ci
```

Si `npm ci` ne fonctionne pas sur votre machine, utilisez :

```bash
npm install
```

---

## 6. Lancement du front-end

Dans le dossier `Front-end` :

```bash
npm start
```

Le front-end démarre sur le port **3001**.

---

## 7. Accéder au site

Une fois le back-end et le front-end lancés, ouvrez l'une de ces URLs dans le navigateur :

```txt
http://localhost:3001/SportSee/profil/12
```

ou :

```txt
http://localhost:3001/SportSee/profil/18
```

Seuls les utilisateurs **12** et **18** sont disponibles dans l'API fournie.

---

## 8. Commandes utiles

### Back-end

```bash
cd Back-end
npm start
```

Lance l'API locale sur :

```txt
http://localhost:3000
```

### Front-end

```bash
cd Front-end
npm start
```

Lance l'application React sur :

```txt
http://localhost:3001
```

### Build de production

```bash
cd Front-end
npm run build
```

Crée une version optimisée du site dans le dossier `Front-end/build`.

### Documentation technique

```bash
cd Front-end
npm run docs
```

Génère la documentation JSDoc dans le dossier `Front-end/docs`.

---

## 9. Utiliser les données mockées

Par défaut, le front-end utilise l'API locale :

```txt
http://localhost:3000
```

Pour forcer l'utilisation des données mockées, créez un fichier `.env` dans le dossier `Front-end` à partir du fichier `.env.example`, puis ajoutez :

```txt
REACT_APP_USE_MOCKED_DATA=true
```

Redémarrez ensuite le front-end avec :

```bash
npm start
```

---

## 10. Modèle de données

`Front-end/src/services/sportSeeApi.js` définit la classe `SportSeeApi`.
Le hook `useSportSeeData` crée une instance pour l'identifiant du profil et
charge en parallèle les quatre ressources normalisées : profil, activité,
sessions moyennes et performances. La classe utilise l'API ou les fichiers
JSON locaux selon la configuration, sans modifier le format des données
transmises aux composants React.

## 11. Problèmes fréquents

### Le site ne charge pas les données

Vérifiez que le back-end est bien lancé dans un terminal séparé :

```bash
cd Back-end
npm start
```

Puis testez :

```txt
http://localhost:3000/user/12
```

### Le port 3000 est déjà utilisé

Fermez l'application qui utilise déjà le port 3000, ou redémarrez votre terminal.

### Le port 3001 est déjà utilisé

React proposera généralement d'utiliser un autre port. Pour ce projet, il est conseillé de libérer le port 3001 afin de garder l'URL prévue :

```txt
http://localhost:3001/SportSee/profil/12
```

### La page affiche une erreur 404

Vérifiez que l'URL contient bien `/SportSee/profil/12` ou `/SportSee/profil/18`.

---

## 12. Résumé rapide

Terminal 1 :

```bash
cd Back-end
npm ci
npm start
```

Terminal 2 :

```bash
cd Front-end
npm ci
npm start
```

URL à ouvrir :

```txt
http://localhost:3001/SportSee/profil/12
```


## Important si `npm install` semble bloqué

Dans ce projet, il est recommandé d’utiliser `npm ci` dans le dossier `Front-end`, car le fichier `package-lock.json` est déjà fourni. Cette commande installe exactement les versions prévues pour le projet.

```bash
cd Front-end
npm ci
```

Si npm affiche `Exit handler never called!` ou si une installation semble bloquée, arrêtez-la avec `Ctrl + C`, puis nettoyez l’installation :

### Windows PowerShell

```bash
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
npm cache clean --force
npm ci
```

### Mac / Linux / Git Bash

```bash
rm -rf node_modules
npm cache clean --force
npm ci
```

Un fichier `.npmrc` est présent dans le dossier `Front-end` pour désactiver l’audit automatique, les messages de financement et la barre de progression npm. Cela évite que l’installation paraisse bloquée alors qu’elle télécharge simplement beaucoup de dépendances.

Version recommandée : Node.js 18 ou 20.
