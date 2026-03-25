/**
 * Đường dẫn icon/tài sản tĩnh trong `public/` (URL gốc site, ví dụ `/share.svg`).
 */
export const icons = {
  share: "/share.svg",
} as const;

export type PublicIconPathKey = keyof typeof icons;
