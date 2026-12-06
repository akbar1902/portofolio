"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, FileSpreadsheet, FileText, PenTool, Presentation } from "lucide-react";
import type { ProjectShowcase as Showcase, ShowcaseImage } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Posisi acak-tapi-tetap untuk tumpukan file "berantakan" */
const PILE = [
  { r: -4, x: -18 },
  { r: 3, x: 20 },
  { r: -2, x: -6 },
  { r: 5, x: 24 },
  { r: -3, x: -16 },
];

/* Kipas sampul (KCDA) */
const FAN = [-9, -4.5, 0, 4.5, 9];

export function ProjectShowcase({ showcase }: { showcase: Showcase }) {
  const { before, after } = showcase;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE }}
      data-showcase
      className="mt-16 sm:mt-20 overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[var(--border)] bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* ============ SEBELUMNYA ============ */}
        <div className="relative bg-[var(--surface-muted)] p-6 sm:p-8">
          <div className="text-[13px] font-semibold text-[var(--ink-faint)]">Sebelumnya</div>
          <p className="mt-1.5 max-w-sm text-[15.5px] font-medium leading-snug text-[var(--ink-muted)]">
            {before.note}
          </p>

          <div className="mt-6 flex h-[250px] sm:h-[300px] flex-col items-center justify-center gap-4">
            {before.duration && (
              <motion.div
                initial={{ opacity: 0, y: 8, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
                className="relative z-20 inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-white shadow-[0_12px_24px_-12px_rgba(18,18,16,0.5)]"
              >
                <Clock className="h-4 w-4" />
                <span className="font-condensed text-[18px] font-extrabold tracking-[-0.02em] leading-none">
                  {before.duration}
                </span>
              </motion.div>
            )}
            {before.files && <FilePile files={before.files} meta={before.filesMeta} />}
            {before.image && (
              <motion.div
                initial={{ opacity: 0, rotate: 0, y: 12 }}
                whileInView={{ opacity: 1, rotate: -2, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                className={before.image.w > before.image.h ? "w-full max-w-[400px]" : "h-full"}
              >
                <Shot
                  img={before.image}
                  className={before.image.w > before.image.h ? "h-auto w-full" : "h-full w-auto"}
                />
              </motion.div>
            )}
          </div>

          {/* Panah penghubung */}
          <div className="absolute left-1/2 -bottom-5 z-10 flex h-10 w-10 -translate-x-1/2 rotate-90 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink)] shadow-[var(--shadow-soft)] lg:left-auto lg:-right-5 lg:bottom-auto lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-0">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* ============ SESUDAHNYA ============ */}
        <div className="p-6 pt-9 sm:p-8 sm:pt-10 lg:pt-8 lg:pl-12">
          <div className="text-[13px] font-semibold text-[var(--orange)]">Sesudahnya</div>
          <p className="mt-1.5 max-w-md text-[15.5px] font-medium leading-snug text-[var(--ink)]">
            {after.note}
          </p>

          <div className="mt-6 flex h-[250px] sm:h-[300px] items-center justify-center">
            {after.layout === "wide" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                whileHover={{ y: -4 }}
                className="w-full max-w-[560px]"
              >
                <Shot img={after.images[0]} className="h-auto w-full" />
              </motion.div>
            )}

            {after.layout === "row" && (
              <div className="flex h-full items-center justify-center gap-4 sm:gap-6">
                {after.images.map((img, i) => (
                  <motion.div
                    key={img.src}
                    initial={{ opacity: 0, y: 18, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 2.5 : -2.5 }}
                    viewport={{ once: true, amount: 0.4 }}
                    whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.12 + i * 0.1 }}
                    className="h-[92%]"
                  >
                    <Shot img={img} className="h-full w-auto" />
                  </motion.div>
                ))}
              </div>
            )}

            {after.layout === "stack" && (
              <div className="flex w-full max-w-[600px] items-center justify-center">
                {after.images.map((img, i) => (
                  <motion.div
                    key={img.src}
                    initial={{ opacity: 0, y: 18, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: i === 0 ? -2 : 3.5 }}
                    viewport={{ once: true, amount: 0.4 }}
                    whileHover={{ y: -8, rotate: 0, scale: 1.03, zIndex: 20 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.12 + i * 0.1 }}
                    style={{ zIndex: i === 0 ? 10 : 1 }}
                    className={i === 0 ? "relative w-[72%] sm:w-[64%]" : "relative -ml-[6%] sm:-ml-[5%] w-[32%] sm:w-[34%]"}
                  >
                    <Shot img={img} className="h-auto w-full" />
                  </motion.div>
                ))}
              </div>
            )}

            {after.layout === "fan" && (
              <div className="flex h-full items-center justify-center">
                {after.images.map((img, i) => (
                  <motion.div
                    key={img.src}
                    initial={{ opacity: 0, y: 24, rotate: 0 }}
                    whileInView={{ opacity: 1, y: Math.abs(FAN[i] ?? 0) * 1.2, rotate: FAN[i] ?? 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    whileHover={{ y: -14, rotate: 0, scale: 1.06, zIndex: 20 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.1 + i * 0.07 }}
                    style={{ zIndex: 10 - Math.abs(i - 2) }}
                    className="relative -mx-6 sm:-mx-8 h-[78%] first:ml-0 last:mr-0"
                  >
                    <Shot img={img} className="h-full w-auto" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Shot({ img, className = "" }: { img: ShowcaseImage; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`select-none rounded-[10px] bg-[#E4E4DE] ring-1 ring-black/[0.06] shadow-[0_22px_40px_-20px_rgba(18,18,16,0.35),0_2px_6px_rgba(18,18,16,0.06)] ${className}`}
    />
  );
}

/** Ikon sesuai jenis berkas */
function fileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase();
  if (!name.includes(".")) return BookOpen;
  if (ext === "xlsx" || ext === "xls") return FileSpreadsheet;
  if (ext === "pptx") return Presentation;
  if (ext === "ai") return PenTool;
  return FileText;
}

function FilePile({ files, meta }: { files: string[]; meta?: string }) {
  const single = files.length === 1;
  const compact = files.length > 4;
  return (
    <div
      className={`relative flex w-full flex-col items-center ${
        single ? "max-w-[330px]" : compact ? "max-w-[280px] -space-y-3" : "max-w-[300px] -space-y-2.5"
      }`}
    >
      {files.map((name, i) => {
        const pos = PILE[i % PILE.length];
        const Icon = fileIcon(name);
        return (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 14, rotate: 0, x: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: single ? -2 : pos.r,
              x: single ? 0 : pos.x,
            }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 240, damping: 22, delay: 0.08 + i * 0.08 }}
            style={{ zIndex: i + 1 }}
            className={`relative flex w-full items-center gap-3 rounded-2xl border border-[var(--border)] bg-white shadow-[0_10px_24px_-14px_rgba(18,18,16,0.3)] ${
              single ? "px-5 py-4" : compact ? "px-3.5 py-2" : "px-4 py-3"
            }`}
          >
            <span
              className={`flex shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--ink-muted)] ${
                single ? "h-12 w-12" : compact ? "h-8 w-8" : "h-9 w-9"
              }`}
            >
              <Icon className={single ? "h-6 w-6" : "h-[18px] w-[18px]"} strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className={`block truncate font-medium text-[var(--ink)] ${single ? "text-[15px]" : compact ? "text-[13.5px]" : "text-[14px]"}`}>
                {name}
              </span>
              {single && meta && (
                <span className="mt-0.5 block text-[13px] leading-snug text-[var(--ink-muted)]">{meta}</span>
              )}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
