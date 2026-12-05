/**
 * Logo Acraft. — titik oranye dan blok gelap yang sisi kirinya cekung
 * mengikuti titik itu, dengan celah tipis di antaranya.
 * Warna blok mengikuti `currentColor`, jadi otomatis ikut warna teks.
 * Saat induknya (`.group`) disorot, titik bergeser sedikit ke kanan.
 */
export function AcraftLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 80"
      fill="none"
      className={`text-[var(--ink)] ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="40"
        cy="40"
        r="40"
        fill="#FF5A1F"
        className="[transform-box:fill-box] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-[5px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      />
      {/* Sisi kiri cekung sepusat dengan titik (r 40 + celah 6 = 46) */}
      <path
        d="M76.22 4H124A16 16 0 0 1 140 20V60A16 16 0 0 1 124 76H76.22A3 3 0 0 1 74 70.98A46 46 0 0 0 74 9.02A3 3 0 0 1 76.22 4Z"
        fill="currentColor"
      />
    </svg>
  );
}
