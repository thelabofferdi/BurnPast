# BurnPast — Design Handoff Pack

Ce dossier est la source de vérité visuelle pour reconstruire la version desktop de BurnPast.

## Ordre de lecture pour un agent de codage
1. `DESIGN_SPEC.md`
2. `tokens.json` ou `tokens.css`
3. `COMPONENTS.md`
4. `INTERACTIONS.md`
5. `ACCESSIBILITY.md`
6. `prototype/index.html`
7. `assets/reference/desktop-mockup-reference.png`

## Règles essentielles
- Web desktop-first, mais structure responsive.
- Ne jamais charger ni téléverser la clé de déchiffrement vers le serveur.
- Le corail est un accent, pas une couleur de fond omniprésente.
- Les ombres sont presque invisibles.
- Les bordures sont discrètes et à faible contraste.
- La précision vient surtout des espaces, du rythme, des tailles et des états.
- Ne pas inclure de fichiers de police propriétaires. Utiliser la pile système indiquée dans les tokens.


## Mise à jour mobile
Lire `mobile/MOBILE_SPEC.md`, `mobile/MOBILE_COMPONENTS.md`, `mobile/MOBILE_COPY.md`, puis `prototype-mobile/`. La référence est `assets/reference/mobile-mockup-reference.png`.
