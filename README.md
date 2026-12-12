# Vision 4K Pro Windows

Vision 4K Pro est un lecteur IPTV Windows destiné aux sources autorisées par l’utilisateur. La version 0.5.0 propose un tableau de bord sombre, les playlists M3U/M3U8, les comptes Xtream Codes, le Live, les films, les séries avec saisons et épisodes, les favoris, l’historique, le guide TV et plusieurs thèmes.

## Robustesse et sécurité

- Analyse des grandes playlists M3U dans un Web Worker pour éviter de bloquer l’interface.
- Rendu limité des listes volumineuses afin de préserver la fluidité.
- Watchdog de flux Live, reconnexion avec limite et basculement HLS/natif après erreurs répétées.
- Délais réseau, annulation des requêtes et messages d’erreur sans affichage des mots de passe.
- Réglages locaux chiffrés par le coffre sécurisé Electron/Windows lorsqu’il est disponible, avec migration des anciens réglages et sauvegarde de secours.
- Aucun serveur, compte ou contenu IPTV n’est intégré au projet.

## Lancer en développement

```bash
npm install
npm start
```

## Tester

```bash
npm test
```

## Construire l’installateur Windows

```bash
npm install
npm run dist
```

L’application doit être utilisée uniquement avec des flux, comptes et serveurs dont l’utilisateur dispose légalement.
