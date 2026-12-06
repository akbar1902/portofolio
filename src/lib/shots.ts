import type { ProjectScreen } from "@/data/projects";

/**
 * Setiap screenshot disimpan sebagai WebP dalam beberapa lebar
 * (`<shot>-480.webp`, `-1280`, `-2000`, dan `-full` = ukuran asli),
 * supaya browser cukup mengunduh yang sesuai layar.
 */
export type ShotSize = 480 | 1280 | 2000 | "full";

export function shotSrc(screen: Pick<ProjectScreen, "shot">, size: ShotSize): string {
  return `/screenshots/${screen.shot}-${size}.webp`;
}

/** srcSet untuk tampilan utama & layar penuh (thumbnail cukup memakai 480). */
export function shotSrcSet(screen: ProjectScreen, query = ""): string {
  return [
    `${shotSrc(screen, 1280)}${query} 1280w`,
    `${shotSrc(screen, 2000)}${query} 2000w`,
    `${shotSrc(screen, "full")}${query} ${screen.w}w`,
  ].join(", ");
}

/** Lebar tampilan gambar di kotak galeri (max-w-6xl dikurangi padding). */
export const STAGE_SIZES = "(min-width: 1200px) 1060px, 92vw";

/** Lebar tampilan gambar di layar penuh. */
export const LIGHTBOX_SIZES = "(min-width: 640px) calc(100vw - 12rem), 100vw";

/**
 * Unduh lebih dulu di latar belakang dengan aturan srcset/sizes yang sama
 * seperti <img> aslinya, sehingga berkas yang dipilih browser identik
 * dan saat ganti gambar sudah ada di cache.
 */
export function preloadShot(screen: ProjectScreen, sizes: string) {
  if (typeof window === "undefined") return;
  const img = new Image();
  img.decoding = "async";
  img.sizes = sizes;
  img.srcset = shotSrcSet(screen);
  img.src = shotSrc(screen, 1280);
}
