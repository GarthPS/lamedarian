# Découpage et maintenance de `index.html` (Lames d'arène)

## Contexte

Le jeu « Lames d'arène », inspiré de Barbarian sur CPC/Amstrad, est actuellement contenu dans un fichier `index.html` monolithique comprenant le balisage, le CSS et le JavaScript. Le dossier comprend aussi `engine.wat`, une source WebAssembly textuelle, ainsi que des notes (`prompt.md`, `prompt-clarified.md`).

Ce fichier est difficile à comprendre et à maintenir. Le projet est destiné aux personnes qui le développent et le maintiennent ; aucun public externe spécifique n'est défini.

## Objectif

Réorganiser le code et les ressources utiles en fichiers aux responsabilités claires afin d'améliorer la compréhension, la maintenance et les évolutions futures. Les limites précises entre fichiers seront choisies après inspection du code existant.

## Périmètre fonctionnel

- Extraire le CSS dans des feuilles de style dédiées.
- Répartir le JavaScript par responsabilité ou fonctionnalité.
- Séparer les données et les assets lorsque cela améliore réellement la clarté ou la maintenance.
- Conserver `index.html` comme point d'entrée du jeu et y garder le HTML principal. Ne charger aucun fragment HTML par `fetch`, qui n'est pas compatible avec le lancement local en `file://`.
- Conserver les fonctionnalités et commandes existantes. Des corrections de bugs, des améliorations modestes de l'interface et la préparation d'évolutions du jeu sont autorisées si elles servent le besoin ; toute nouvelle fonctionnalité concrète reste à définir avant de l'entreprendre.
- Prendre en compte `engine.wat` et son binaire `.wasm` dans le découpage et le fonctionnement du jeu.
- Les fichiers `prompt.md` et `prompt-clarified.md` ne sont pas concernés.

## Hors périmètre

- Rendre obligatoire un serveur ou un backend pour jouer.
- Imposer une compilation ou un bundler pour distribuer ou lancer le jeu.
- Ajouter des fonctionnalités de jeu qui n'auront pas été précisées.
- Changer le moteur du jeu sans besoin établi.

## Arborescence indicative

À adapter après inspection ; éviter de créer des fichiers ou dossiers sans responsabilité identifiable.

```text
index.html            (point d'entrée et HTML principal)
css/                  (feuilles de style)
js/                   (scripts classiques, regroupés par responsabilité)
wasm/                 (binaire compilé depuis engine.wat, si ce choix est retenu)
assets/               (ressources du jeu, si leur extraction est utile)
```

## Contraintes techniques

- **Compatibilité `file://` impérative** : le jeu doit pouvoir être distribué sous forme de fichiers locaux et joué en ouvrant directement `index.html`, sans serveur.
- Cibler les navigateurs récents sur ordinateur : Chrome, Firefox et Edge.
- Utiliser des scripts JavaScript classiques chargés avec des balises `<script src>` dans un ordre maîtrisé. Ne pas dépendre de `import`/`export` natifs, qui ne fonctionnent généralement pas depuis `file://`.
- N'ajouter une bibliothèque ou un framework que si son bénéfice est clair et s'il respecte les contraintes de lancement local, sans imposer de serveur ou de compilation.
- Les chemins vers les scripts, styles et ressources doivent rester compatibles avec la distribution locale.

## Tests et critères de succès

Valider le résultat par des contrôles manuels et automatisés :

1. Ouvrir directement `index.html` depuis le système de fichiers et vérifier le lancement sans erreur dans la console.
2. Tester manuellement les parcours de jeu, contrôles, écrans, sons et effets présents.
3. Ajouter ou exécuter des tests automatisés ciblés, notamment avec Playwright si l'outillage du projet le permet, pour les parcours critiques et les règles de jeu pertinentes.
4. Comparer le rendu avant et après ; tout écart doit correspondre à une amélioration ou correction volontaire.
5. Vérifier que les fichiers restent organisés selon des responsabilités compréhensibles et que les fonctionnalités existantes restent opérationnelles.

Les outils de test peuvent être utilisés pendant le développement, mais ne doivent pas devenir une condition pour distribuer ou jouer au jeu.

## Points en suspens

- **Chargement de WebAssembly avec `file://`** : le chargement d'un fichier `.wasm` via `fetch` ou `WebAssembly.instantiateStreaming` peut être bloqué dans ce contexte. Il faut définir une solution compatible avec l'exigence sans serveur avant de retenir l'architecture.
- **Compilation de `engine.wat`** : la chaîne de compilation WAT vers WASM et la façon de fournir ou régénérer le binaire restent à définir.
- **Évolutions fonctionnelles** : des évolutions sont possibles, mais aucune nouvelle fonctionnalité précise n'est incluse à ce stade.
- **Améliorations de l'interface et corrections** : les changements concrets et leur ampleur seront fixés après inspection du jeu.
- **Tests automatisés** : confirmer les outils déjà disponibles et les parcours/règles critiques à couvrir.
