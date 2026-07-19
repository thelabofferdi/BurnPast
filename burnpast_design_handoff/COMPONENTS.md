# Composants et contrats visuels

## Header
Hauteur 96 px. Logo à gauche, navigation centrée, actions à droite.
- liens : 14 px / 500 ;
- bouton Open App : 112 × 44 px ;
- bouton thème : 44 × 44 px.

## Button
Variantes : `primary`, `secondary`, `ghost`, `icon`.
États obligatoires : default, hover, pressed, focus-visible, disabled, loading.

## Segmented expiry
Valeurs : `5m`, `1h`, `1d`, `7d`, `30d`.
Une seule valeur active.
Support clavier : flèches gauche/droite et espace.

## Secret editor
- `maxlength` configurable ;
- compteur octets, pas seulement caractères ;
- monospace facultatif uniquement dans la zone de secret ;
- ne pas afficher de surlignage syntaxique dans la V1.

## Security switch
Label cliquable. Ne jamais dépendre uniquement de la couleur pour montrer l’état.

## Password field
Autocomplétion désactivée uniquement si justifié. Bouton révéler accessible avec `aria-label`.

## Educational card
Structure :
`icon / title / description`.
Pas de lien caché sur toute la carte sauf si le curseur et le focus l’indiquent clairement.

## Toast
- succès : “Secure link copied.”
- erreur : message concret, pas “Something went wrong”.
- durée : 4 à 6 secondes.
