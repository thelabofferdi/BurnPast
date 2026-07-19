# BurnPast — Spécification mobile

## Cible
Web app responsive et PWA. Référence 390 px, validation 320, 375, 390 et 430 px. Safe areas iOS/Android obligatoires.

## Layout
- Une colonne, padding horizontal 20 px ; 16 px sous 375 px.
- Header 64 px, logo 36 px, contrôle thème 44 px.
- Aucun menu desktop sur mobile.
- CTA pleine largeur, 54 px de haut.
- Zones tactiles minimales : 44 × 44 px.
- `padding-top: max(20px, env(safe-area-inset-top))`.
- `padding-bottom: max(20px, env(safe-area-inset-bottom))`.

## Typographie
- Hero : 36 px, line-height 1, tracking -1,35 px.
- Corps : 15 px.
- Labels : 13–14 px, semibold.
- Microtexte : jamais sous 10 px ; préférer 11–12 px.

## Création
- Hero compact : “Share secrets. / Not trust.”
- Éditeur : 190 px, minimum 150 px, maximum 220 px.
- Compteur octets en bas à droite.
- “Only you own the key.” en bas à gauche.
- Expiration : 5 capsules en ligne à partir de 375 px ; grille 3+2 sous 360 px.
- Switch 50 × 30 px.
- Champ mot de passe 50 px.
- Bouton principal 54 px.

## Écrans obligatoires
1. Création.
2. Chiffrement local.
3. Secret prêt.
4. Avant révélation.
5. Secret révélé.
6. Secret détruit ou expiré.

### Chiffrement
Icône centrale, titre, texte court, liste d’étapes : Encrypting, Generating key, Uploading, Almost done. N’afficher cet écran que si l’opération dépasse environ 350 ms ; aucun délai artificiel.

### Secret prêt
Carte contenant le lien, copie, avertissement “The key is in the link.”, actions Copy Link, QR Code, Share, New Secret, puis CTA Create Another.

### Avant révélation
Mode sombre `#121317`, flamme corail, compte à rebours circulaire, détails du secret et CTA Reveal Secret.

### Secret révélé
Mode sombre, contenu monospace, actions Copy et Download si autorisé, CTA Delete Now. Expliquer la suppression automatique.

### Secret disparu
Mode sombre, titre “This secret is gone.”, texte “It was either viewed or expired.”, CTA Create a Secret.

## Responsive
- 320–359 px : padding 16 px et expiration en 3+2.
- 360–430 px : layout standard.
- 768–1179 px : tablette.
- ≥1180 px : design desktop.

## Clavier virtuel
Le clavier ne doit jamais masquer le CTA actif. Faire défiler le champ focalisé dans la zone visible. Éviter un CTA fixe s’il recouvre le contenu.

## PWA
Manifest, icônes 192/512, `display: standalone`, theme color `#FAFAF9`. Ne jamais mettre en cache ni journaliser un secret, un payload ou une clé.

## Sécurité
La clé ne quitte jamais le navigateur et reste dans le fragment URL. Le serveur ne reçoit que le payload chiffré.

## Accessibilité
Contraste AA, VoiceOver/TalkBack, focus visible, labels explicites. Ne pas annoncer le compte à rebours chaque seconde. Confirmation pour les suppressions irréversibles.

## Mouvement
180–240 ms, fondu et translation de 6 px. Respect strict de `prefers-reduced-motion`.
