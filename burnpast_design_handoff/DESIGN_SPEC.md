# BurnPast — Spécification de direction artistique desktop

## 1. Intention
BurnPast doit donner une impression de calme, de maîtrise et de confidentialité. Le design emprunte la rigueur des produits Apple, la précision de Linear et la vitesse de Raycast, sans copier leur identité.

Promesse principale :
**Share secrets. Not trust.**

Signature :
**Private by design.**

## 2. Composition générale
- Largeur cible : 1440 à 1600 px.
- Conteneur maximum : 1480 px.
- Marges latérales : 56 px, jamais moins de 32 px sur desktop compact.
- En-tête : 96 px.
- Hero : grille 38/62.
- Colonne gauche : manifeste, actions, garanties.
- Colonne droite : panneau de création.
- Fond : blanc cassé `#FAFAF9`, avec une lueur corail très diffuse en bas à gauche.
- Aucun motif décoratif chargé.

## 3. Grille
Utiliser une grille de 12 colonnes :
- gouttière : 24 px ;
- colonne gauche : 4 à 5 colonnes ;
- panneau produit : 7 à 8 colonnes ;
- largeur utile du formulaire : environ 590 px ;
- rail pédagogique : 250 à 280 px.

Le panneau principal utilise :
`grid-template-columns: minmax(0, 1fr) 270px`.

## 4. Typographie
Pile :
`"SF Pro Display", "SF Pro Text", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.

Ne pas embarquer SF Pro. Le navigateur utilisera la police Apple sur macOS/iOS, Inter ou la police système ailleurs.

- Hero : 64 px / 0,98 / 700 / tracking -2,4 px.
- Titre de panneau : 24 px / 1,2 / 650.
- Corps : 16 px / 1,55.
- Labels : 14 px / 1,3 / 600.
- Microtexte : 13 px / 1,45.
- Texte secondaire : `#6E7078`.

## 5. Palette
- Ink : `#111216`
- Canvas : `#FAFAF9`
- Surface : `#FFFFFF`
- Surface douce : `#F6F6F4`
- Ligne : `#E8E8E4`
- Corail : `#FF654F`
- Dégradé marque : `#FF8A48 → #FF654F → #FF3D68`
- Vert sécurité : `#1E9C77`
- Lavande reveal : `#8E64C7`

## 6. Surfaces
Panneau principal :
- fond blanc ;
- rayon 28 px ;
- bordure 1 px `#EEEEEA` ;
- ombre `0 24px 60px rgba(17,18,22,.08)` ;
- padding 32–36 px.

Cartes pédagogiques :
- rayon 16 px ;
- bordure 1 px ;
- fond blanc ;
- pas d’ombre forte.

## 7. Logo
Le symbole combine :
- cadenas : contrôle et confidentialité ;
- flamme : disparition et caractère éphémère ;
- trou de serrure : propriété de la clé.

Zone de protection :
- minimum 25 % de la largeur du symbole autour du logo.
- taille minimale symbole web : 24 px.
- taille recommandée en header : 40–44 px.
- ne pas déformer, incliner, ajouter une ombre ou changer le dégradé.

## 8. Hero gauche
Titre sur deux lignes :
- “Share secrets.” en noir.
- “Not trust.” en dégradé ou corail.
- largeur maximale : 510 px.
- espace titre → sous-titre : 28 px.
- CTA principal noir, secondaire blanc.
- ligne de garanties : 4 éléments, icônes dans des cercles de 52 px.

## 9. Formulaire
Zone secrète :
- hauteur : 160 à 180 px.
- rayon 14 px.
- bordure `#E5E5E1`.
- padding 18 px.
- compteur en bas à droite.
- focus : bordure corail + halo 4 px à 16 %.

Expiration :
- boutons 60 × 42 px approximativement.
- sélection : fond noir, texte blanc.
- non sélectionné : fond blanc, bordure.
- transition 140 ms.

Burn after reading :
- ligne de 72 px environ.
- switch 50 × 30 px.
- actif : dégradé corail.
- le texte descriptif doit préciser l’irréversibilité.

Mot de passe :
- champ 48 px.
- icône cadenas à gauche, œil à droite.
- mot “optional” en gris dans le label.

CTA :
- hauteur 52 px.
- rayon 14 px.
- fond `#111216`.
- texte blanc, 15 px, 650.
- hover : translateY(-1px), fond `#1B1D22`.
- active : scale(.985).

## 10. Rail pédagogique
Trois cartes verticales :
1. Key — corail
2. Payload — vert
3. Reveal — lavande

Chaque carte :
- icône 44 px dans un disque coloré très clair ;
- titre 14 px semibold ;
- texte 12–13 px ;
- espacement interne 18 px.

## 11. Footer
Très discret :
- bordure supérieure ;
- texte 12 px ;
- copyright à gauche ;
- manifeste au centre ;
- liens légaux à droite.

## 12. États à prévoir
- vide ;
- saisie ;
- limite de taille ;
- mot de passe visible/masqué ;
- chiffrement ;
- génération de clé ;
- upload ;
- succès ;
- erreur réseau ;
- expiré ;
- déjà révélé ;
- destruction confirmée.

## 13. Ce qui est interdit
- gradients massifs en arrière-plan ;
- glassmorphism excessif ;
- ombres noires lourdes ;
- coins arrondis incohérents ;
- icônes emoji ;
- animations lentes décoratives ;
- texte technique non expliqué ;
- imitation exacte d’un écran Apple.
