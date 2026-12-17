# Installation Windows avec npm

Si `npm install` affiche beaucoup de `npm WARN deprecated`, ce n'est pas bloquant.
En revanche, si tu vois `npm error Exit handler never called!`, il faut nettoyer npm puis réinstaller.

## 1. Ouvrir PowerShell dans le dossier Front-end

```powershell
cd C:\chemin\vers\Projet12-main\Front-end
```

## 2. Vérifier la version de Node

```powershell
node -v
npm -v
```

Version recommandée : Node 18 LTS ou Node 20 LTS.

## 3. Nettoyer avant installation

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
npm cache clean --force
```

## 4. Installer avec npm

Commande recommandée :

```powershell
npm ci --no-audit --no-fund --registry=https://registry.npmjs.org/
```

Si `npm ci` ne passe pas, utiliser :

```powershell
npm install --no-audit --no-fund --registry=https://registry.npmjs.org/
```

## 5. Lancer le front-end

```powershell
npm start
```

Le front doit s'ouvrir sur :

```txt
http://localhost:3001/SportSee/profil/12
```

## 6. Lancer le back-end dans un autre terminal

```powershell
cd C:\chemin\vers\Projet12-main\Back-end
npm install --no-audit --no-fund
npm start
```

Le back-end tourne sur :

```txt
http://localhost:3000
```
