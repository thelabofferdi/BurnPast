# Prompt de départ pour l’agent de codage

Tu dois reconstruire la page desktop BurnPast à partir de ce dossier.

Sources de vérité, par priorité :
1. `tokens.json`
2. `DESIGN_SPEC.md`
3. `COMPONENTS.md`
4. `assets/reference/desktop-mockup-reference.png`
5. `prototype/index.html` et `prototype/styles.css`

Contraintes :
- Utiliser des composants réutilisables.
- Ne pas coder des positions absolues pour imiter une capture.
- Respecter la grille, les tailles, les états et l’accessibilité.
- Ne jamais envoyer la clé de déchiffrement au backend.
- La clé doit rester dans le fragment URL.
- Ne pas importer de police propriétaire.
- Produire un résultat fonctionnel à 1440 px, 1536 px et 1920 px.
- Ajouter les états : focus, hover, pressed, disabled, loading, error et success.
- Vérifier au clavier et à 200 % de zoom.
- Comparer visuellement le résultat avec la maquette après chaque grande étape.

Livrables attendus :
- page desktop ;
- composants UI ;
- tokens centralisés ;
- tests essentiels ;
- capture finale à 1440 × 1024.


## Extension mobile obligatoire
Implémenter six états réels : création, chiffrement, succès, avant révélation, révélé, détruit/expiré. Valider à 320, 375, 390 et 430 px avec safe areas et clavier virtuel. Ne pas reproduire la planche multi-écrans par positionnement absolu.
