# Roulade directionnelle dans Lames d'arène

## Contexte

Le projet est un jeu de duel à l'épée jouable dans un navigateur. Le joueur se déplace dans une arène en deux dimensions et peut déjà effectuer une roulade. La demande initiale est de faire partir la roulade dans le bon sens du mouvement.

## Objectif

Faire en sorte que la roulade parte dans le sens réel du déplacement du personnage au moment où elle commence, puis lui donner une accélération perceptible pendant sa seconde moitié.

## Périmètre fonctionnel

- Conserver la commande existante : double-taper une direction horizontale, puis appuyer sur la touche bas.
- Déterminer le sens initial de la roulade d'après le déplacement réel du personnage au déclenchement.
- Si le personnage est immobile au déclenchement, utiliser la dernière direction horizontale pressée.
- Verrouiller le sens choisi au début de la roulade : un changement de mouvement ultérieur ne doit pas la faire changer de sens.
- Autoriser la roulade aussi bien au sol qu'en l'air.
- Accélérer progressivement la roulade pendant sa seconde moitié.
- Appliquer la roulade directionnelle au joueur comme à l'adversaire contrôlé par l'IA.
- Aux bords de l'arène, faire rebondir la roulade et la faire repartir dans l'autre sens.

## Hors périmètre

- Remplacer la commande actuelle de roulade.
- Faire suivre à la roulade les changements de direction en cours d'exécution.
- Ajouter des commandes ou des animations distinctes pour une esquive aérienne.

## Utilisateurs concernés

- Le joueur, qui contrôle son personnage au clavier.
- L'adversaire contrôlé par l'IA, qui doit également pouvoir effectuer cette roulade.

## Contraintes techniques

- Le jeu est actuellement implémenté dans `index.html` avec JavaScript et Canvas 2D ; le calcul de position et les limites de l'arène s'appuient sur WebAssembly.
- Préserver les autres commandes, le combat et les limites de déplacement de l'arène.
- Ne pas ajouter de dépendance externe pour cette évolution.

## Critères de succès

- Une roulade déclenchée pendant un déplacement commence dans le sens de ce déplacement, indépendamment du sens vers lequel le personnage regarde.
- Si le personnage est immobile, la roulade utilise la dernière direction horizontale pressée.
- La roulade garde son sens initial jusqu'à son rebond ou sa fin.
- La roulade peut commencer en l'air.
- Sa vitesse augmente progressivement pendant sa seconde moitié.
- Quand elle atteint un bord de l'arène, elle repart dans le sens opposé.
- Le comportement est disponible pour le personnage du joueur et pour l'adversaire IA.
- Les commandes de déplacement, de saut, de roulade et de combat existantes continuent de fonctionner.

## Points en suspens

- Le taux ou la courbe exacte d'accélération n'a pas été spécifié. Il reste à le régler pour obtenir une accélération visible mais contrôlable, sans changer involontairement la durée existante de la roulade.
