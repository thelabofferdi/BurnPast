# Interactions et mouvement

## Principes
- Les animations expliquent un changement d’état.
- Durée standard : 220 ms.
- Apparition de carte : opacity 0→1 et translateY(8px→0).
- Hover bouton : 140 ms.
- Aucun délai artificiel pendant le chiffrement.

## Séquence de création
1. Validation locale.
2. Chiffrement AES-GCM local.
3. Génération de la clé.
4. Envoi du payload chiffré.
5. Construction du lien avec clé dans le fragment URL.
6. Écran “Secret Ready”.

Afficher les étapes uniquement si l’opération dépasse 350 ms. Sinon, transition directe.

## Réduction des mouvements
Respecter `prefers-reduced-motion: reduce`.
Désactiver les translations et ressorts, conserver les fondus courts.
