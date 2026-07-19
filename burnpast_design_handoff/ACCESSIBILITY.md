# Accessibilité

- Contraste WCAG AA minimum.
- Focus visible sur tous les contrôles.
- Zone cliquable minimale : 44 × 44 px.
- Structure sémantique : header, main, section, form, aside, footer.
- Le titre principal est un seul `h1`.
- Les explications Key/Payload/Reveal doivent rester compréhensibles sans icônes.
- Les erreurs sont associées aux champs via `aria-describedby`.
- Annoncer la création du lien avec une région `aria-live="polite"`.
- Ne jamais copier automatiquement le lien sans retour utilisateur explicite.
- Tester zoom 200 % et navigation clavier complète.
