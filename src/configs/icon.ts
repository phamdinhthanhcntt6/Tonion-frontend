export const icons = {
  share: "/share.svg",
  google: "/google.svg",
} as const;

export type PublicIconPathKey = keyof typeof icons;
