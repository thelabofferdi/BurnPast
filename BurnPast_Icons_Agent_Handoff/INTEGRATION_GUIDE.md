# Guide d’intégration

## Méthode recommandée
Copier le dossier `svg/` dans :
`src/assets/icons/burnpast/`

Puis créer un registre d’icônes unique.

## React
```tsx
import type { ImgHTMLAttributes } from "react";

const iconMap = {
  logo: "/assets/icons/burnpast/01-logo.svg",
  flame: "/assets/icons/burnpast/02-flame.svg",
  lock: "/assets/icons/burnpast/03-lock.svg",
  key: "/assets/icons/burnpast/04-key.svg",
  shield: "/assets/icons/burnpast/05-shield.svg",
  burn: "/assets/icons/burnpast/06-burn.svg",
  reveal: "/assets/icons/burnpast/07-reveal.svg",
  secret: "/assets/icons/burnpast/08-secret.svg",
  expired: "/assets/icons/burnpast/09-expired.svg",
  link: "/assets/icons/burnpast/10-link.svg",
  copy: "/assets/icons/burnpast/11-copy.svg",
  share: "/assets/icons/burnpast/12-share.svg",
  qrCode: "/assets/icons/burnpast/13-qr-code.svg",
  download: "/assets/icons/burnpast/14-download.svg",
  upload: "/assets/icons/burnpast/15-upload.svg",
  eye: "/assets/icons/burnpast/16-eye.svg",
  eyeOff: "/assets/icons/burnpast/17-eye-off.svg",
  success: "/assets/icons/burnpast/18-success.svg",
  warning: "/assets/icons/burnpast/19-warning.svg",
  close: "/assets/icons/burnpast/20-close.svg",
} as const;

export type BurnPastIconName = keyof typeof iconMap;

type Props = {
  name: BurnPastIconName;
  size?: number;
  decorative?: boolean;
  label?: string;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "alt">;

export function BurnPastIcon({
  name,
  size = 24,
  decorative = true,
  label,
  ...props
}: Props) {
  if (!decorative && !label) {
    throw new Error("A non-decorative icon requires a label.");
  }

  return (
    <img
      src={iconMap[name]}
      width={size}
      height={size}
      alt={decorative ? "" : label ?? ""}
      aria-hidden={decorative ? true : undefined}
      {...props}
    />
  );
}
```

## Tailles
- 16 px : dense UI, seulement si lisible
- 20 px : contrôles compacts
- 24 px : taille standard
- 32 px : cartes pédagogiques
- 40–44 px : identité et hero

## Boutons icône
Toujours :
- zone interactive minimum 44 × 44 px ;
- `aria-label` ;
- état focus visible ;
- tooltip facultatif, jamais comme seul label.

## CSS
```css
.icon-button {
  width: 44px;
  height: 44px;
  display: inline-grid;
  place-items: center;
  border-radius: 12px;
}

.icon-button:focus-visible {
  outline: none;
  box-shadow: 0 0 0 4px rgba(255, 101, 79, .16);
}
```

## À éviter
- filtres CSS qui déforment les couleurs ;
- `stroke-width` modifié dynamiquement ;
- SVG étirés sans ratio ;
- icônes à 18, 22, 27 px au hasard ;
- usage décoratif excessif.
