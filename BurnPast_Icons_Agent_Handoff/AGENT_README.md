# BurnPast Icons — Agent Handoff

Ce dossier est la source de vérité pour l’intégration des icônes BurnPast.

## Objectif
Remplacer progressivement les icônes génériques par un langage visuel cohérent, reconnaissable et propriétaire.

## Ordre de lecture
1. `AGENT_README.md`
2. `ICON_DIRECTION.md`
3. `ICON_USAGE_MAP.md`
4. `INTEGRATION_GUIDE.md`
5. `manifest.json`
6. `svg/`

## Règles absolues
- Ne pas redessiner les SVG dans le code.
- Ne pas modifier les `viewBox`.
- Ne pas changer les épaisseurs de trait.
- Ne pas mélanger plusieurs bibliothèques sur un même écran.
- Les icônes BurnPast priment sur Lucide, Heroicons ou Font Awesome.
- Les icônes d’action doivent avoir un label accessible.
- Ne jamais utiliser une icône seule pour transmettre une information critique.
- Préserver le gradient de marque uniquement sur les icônes qui l’emploient déjà.

## Direction
- Grille : 24 × 24
- Stroke : 2 px
- Cap : round
- Join : round
- Couleur principale : `#111216`
- Accent : `#FF8A48 → #FF654F → #FF3D68`
- Taille standard UI : 20 ou 24 px
- Taille marketing : 28 à 36 px
- Taille logo : 32 à 44 px

## Priorité d’intégration
1. Header et logo
2. Formulaire principal
3. Cartes Key / Payload / Reveal
4. Écran Secret Ready
5. Écran Reveal
6. États expired / destroyed
7. Actions secondaires

## Validation
Comparer le rendu à 100 %, 125 % et 200 % de zoom.
Vérifier la lisibilité en mode clair et sombre.
