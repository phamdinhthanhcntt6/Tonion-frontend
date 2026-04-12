export const images = {
  image_auth: "/image_auth.svg",
} as const;

export type PublicImagePathKey = keyof typeof images;
