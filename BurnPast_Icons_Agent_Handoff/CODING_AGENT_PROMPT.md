# Prompt prêt à donner à l’agent de codage

Intègre le pack d’icônes BurnPast fourni dans ce dossier.

Contraintes :
1. Copie `svg/` dans les assets du projet.
2. Crée un registre centralisé des icônes.
3. N’importe jamais directement un chemin SVG dans les composants métier.
4. Utilise les noms sémantiques définis dans `manifest.json`.
5. Respecte le mapping de `ICON_USAGE_MAP.md`.
6. Remplace d’abord les icônes existantes sur :
   - header ;
   - formulaire ;
   - cartes Key/Payload/Reveal ;
   - écran Secret Ready ;
   - écran Reveal ;
   - écran Expired.
7. Conserve les SVG inchangés.
8. Assure une zone tactile de 44 × 44 px pour les boutons icône.
9. Ajoute les labels ARIA nécessaires.
10. Utilise une icône externe uniquement si aucune icône BurnPast ne couvre le besoin.

Avant de terminer :
- vérifier mode clair et sombre ;
- vérifier 100 %, 125 % et 200 % de zoom ;
- vérifier mobile 320, 375, 390 et 430 px ;
- produire une capture avant/après des principaux écrans ;
- signaler les besoins d’icônes manquantes au lieu d’improviser un style différent.
