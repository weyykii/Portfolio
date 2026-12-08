# Portfolio de Simon

Portfolio statique et bilingue avec un parcours 3D au défilement, des projets, un mémoire et un terminal interactif.

## Choix d’interface

- **Navigation et matière.** La barre flottante garde les destinations visibles et indique la section en cours. Le verre dynamique appartient à cette couche de commandes. Les détails et les textes utilisent des surfaces opaques. [Matières](https://developer.apple.com/design/human-interface-guidelines/materials) · [Navigation](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- **Lecture et actions.** Les titres et le texte établissent la hiérarchie. Les boutons pleins signalent les actions principales. Les technologies, le parcours et les coordonnées utilisent des groupes faciles à parcourir. [Typographie](https://developer.apple.com/design/human-interface-guidelines/typography) · [Boutons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Listes](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- **Détails et mouvement.** Les projets s’ouvrent dans un panneau adapté à la largeur de l’écran. La traversée du O accompagne le défilement. Les ancres, le clavier et le mode statique donnent accès au même contenu. [Panneaux](https://developer.apple.com/design/human-interface-guidelines/sheets) · [Mouvement](https://developer.apple.com/design/human-interface-guidelines/motion) · [Accessibilité](https://developer.apple.com/design/human-interface-guidelines/accessibility)

## Ouvrir le site en local

Installe Node.js 24, puis ouvre un terminal dans le dossier du dépôt.

```sh
npm ci
npm run dev
```

Ouvre l’adresse `Local` affichée dans le terminal. Sous Windows PowerShell, utilise `npm.cmd` à la place de `npm` si l’exécution des scripts PowerShell est bloquée. `Ctrl+C` arrête le serveur.

Pour tester les fichiers qui seront publiés, compile le site et lance son aperçu.

```sh
npm run build
npm run preview
```

Le dossier `dist/` contient le HTML, les ressources et les PDF. Le fichier `public/staticwebapp.config.json` est copié automatiquement à sa racine. Azure applique un cache long aux fichiers versionnés de `/assets/` et revalide les autres fichiers à chaque utilisation.

## Publier sur Azure depuis GitHub

1. Dans le [portail Azure](https://portal.azure.com/), crée une ressource **Static Web App**. Sélectionne **Autre / Other** comme source de déploiement pour utiliser le workflow déjà inclus dans le dépôt. [Créer la ressource avec une source personnalisée](https://learn.microsoft.com/en-us/azure/static-web-apps/external-providers#create-a-static-web-app)
2. Dans **Vue d’ensemble**, sélectionne **Gérer le jeton de déploiement / Manage deployment token** et copie le jeton directement vers le [formulaire de secret GitHub](https://github.com/weyykii/Portfolio/settings/secrets/actions/new). Nomme le secret `AZURE_STATIC_WEB_APPS_API_TOKEN`. Garde sa valeur uniquement dans les secrets Actions.
3. Dans les [variables Actions du dépôt](https://github.com/weyykii/Portfolio/settings/variables/actions), ajoute `SITE_URL` avec l’URL publique HTTPS donnée par Azure, par exemple `https://ton-site.azurestaticapps.net/`. Cette variable permet de générer l’adresse officielle de la page et l’URL absolue de l’image de partage.
4. Dans [Actions → Portfolio sur Azure](https://github.com/weyykii/Portfolio/actions/workflows/azure-static-web-apps.yml), clique sur **Run workflow**, puis choisis **main**. Par la suite, chaque push sur `main` lance la compilation et publie le site quand le secret est configuré. Le workflow publie directement le dossier `dist/`. [Configuration du déploiement d’un dossier déjà compilé](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration#skip-building-front-end-app)
5. Une fois la publication réussie, ouvre l’URL Azure. Vérifie l’accueil, le défilement dans le **O**, le [terminal](#vérifier-le-terminal-et-les-pdf) et les téléchargements.

### Vérifier le terminal et les PDF

À la fin de l’adresse du site, ajoute `#terminal` pour ouvrir directement le terminal. Tape `help`, puis utilise `cv` et `memoire` pour vérifier que les deux PDF se téléchargent. Essaie aussi le changement de langue depuis la navigation.

## Mettre à jour le contenu

Les textes se trouvent dans `src/content/fr.ts` et `src/content/en.ts`. Les documents `public/cv.pdf` et `public/memoire.pdf`, les captures de projet et les coordonnées sont provisoires. Remplace-les avec les contenus définitifs avant de partager le lien.
