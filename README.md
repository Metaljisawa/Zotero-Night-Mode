# Zotero Night Mode

Extension Zotero qui ajoute un bouton (lune / soleil) en haut à droite de la fenêtre pour passer du mode clair au mode nuit en un clic. Le raccourci clavier est `Ctrl+Maj+D` (`Cmd+Maj+D` sur Mac).

Le mode nuit couvre la bibliothèque, les notes et le lecteur, pages PDF comprises. L'extension s'appuie sur le thème sombre intégré à Zotero, et le choix est conservé au redémarrage.

Testée sous Linux avec Zotero 7.0.32, 8.0, 9.0.2, 10.0.1 et 11.0.1.

## Installation

1. Récupérer `zotero-night-mode.xpi`, ou le construire avec `./build.sh`.
2. Dans Zotero, ouvrir **Outils > Plugins**.
3. Cliquer sur la roue dentée, puis **Install Plugin From File…**, et choisir le fichier `.xpi`.

## Bon à savoir

- Le bouton modifie le même réglage que l'apparence dans les paramètres généraux de Zotero. Pour suivre de nouveau le thème du système, y choisir le mode automatique.
- Pour garder des pages PDF claires en mode nuit, changer le thème sombre dans les options d'apparence du lecteur (`Aa`, à partir de Zotero 8).
- Si l'extension est désinstallée, Zotero garde le dernier thème choisi.

## Code

- `manifest.json` : identité de l'extension et versions de Zotero acceptées
- `bootstrap.js` : bouton, raccourci et bascule du thème
- `icons/` : icônes
- `updates.json` : manifeste de mise à jour lu par Zotero, à compléter à chaque nouvelle version
- `build.sh` : construit le fichier `.xpi`

## Licence

MIT
