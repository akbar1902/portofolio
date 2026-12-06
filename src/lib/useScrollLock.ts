import { useEffect } from "react";

/**
 * Mengunci gulir halaman selama `active` bernilai true.
 * Dipasang di <html> (bukan <body>) dan dibantu `scrollbar-gutter: stable`
 * di globals.css, sehingga isi halaman tidak bergeser saat scrollbar hilang.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, [active]);
}
