export const burnPastIcons = {
  logo: "01-logo.svg",
  flame: "02-flame.svg",
  lock: "03-lock.svg",
  key: "04-key.svg",
  shield: "05-shield.svg",
  burn: "06-burn.svg",
  reveal: "07-reveal.svg",
  secret: "08-secret.svg",
  expired: "09-expired.svg",
  link: "10-link.svg",
  copy: "11-copy.svg",
  share: "12-share.svg",
  qrCode: "13-qr-code.svg",
  download: "14-download.svg",
  upload: "15-upload.svg",
  eye: "16-eye.svg",
  eyeOff: "17-eye-off.svg",
  success: "18-success.svg",
  warning: "19-warning.svg",
  close: "20-close.svg",
} as const;

export type BurnPastIconName = keyof typeof burnPastIcons;
