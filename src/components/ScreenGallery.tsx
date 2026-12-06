"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, RotateCw, X } from "lucide-react";
import type { ProjectItem, ProjectScreen } from "@/data/projects";
import { LIGHTBOX_SIZES, STAGE_SIZES, preloadShot, shotSrc, shotSrcSet } from "@/lib/shots";
import { useScrollLock } from "@/lib/useScrollLock";

const EASE = [0.16, 1, 0.3, 1] as const;

const SLIDE = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
};

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Gambar screenshot: ukurannya sudah pasti sebelum berkas termuat     */
/* (lebar dihitung dari tinggi/lebar wadah lewat container query),     */
/* tampil sebagai kerangka berdenyut saat memuat, dan mencoba ulang    */
/* sendiri bila jaringan gagal.                                        */
/* ------------------------------------------------------------------ */

const MAX_RETRY = 3;

function ShotImage({
  screen,
  alt,
  sizes,
  eager,
  className = "",
  tone = "light",
}: {
  screen: ProjectScreen;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
  tone?: "light" | "dark";
}) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const query = attempt ? `?r=${attempt}` : "";

  // Gambar dari cache bisa selesai sebelum React memasang onLoad.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, [attempt]);

  const box = {
    width: `min(100cqw, calc(100cqh * ${screen.w / screen.h}))`,
    aspectRatio: `${screen.w} / ${screen.h}`,
  };

  if (failed) {
    return (
      <div
        style={box}
        className={`flex flex-col items-center justify-center gap-3 text-center ${className} ${
          tone === "dark" ? "bg-white/[0.06] text-white/70" : "bg-[#E6E6E0] text-[var(--ink-muted)]"
        }`}
      >
        <span className="text-[14px]">Gambar belum berhasil dimuat.</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setFailed(false);
            setLoaded(false);
            setAttempt((a) => a + 1);
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer transition-colors ${
            tone === "dark"
              ? "bg-white text-[var(--ink)] hover:bg-white/85"
              : "bg-[var(--ink)] text-white hover:bg-black"
          }`}
        >
          <RotateCw className="h-3.5 w-3.5" />
          Muat ulang
        </button>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={attempt}
      ref={ref}
      src={`${shotSrc(screen, 1280)}${query}`}
      srcSet={shotSrcSet(screen, query)}
      sizes={sizes}
      width={screen.w}
      height={screen.h}
      alt={alt}
      draggable={false}
      decoding="async"
      loading={eager ? "eager" : "lazy"}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (attempt < MAX_RETRY) {
          window.setTimeout(() => setAttempt((a) => a + 1), 600 * (attempt + 1));
        } else {
          setFailed(true);
        }
      }}
      style={box}
      className={`h-auto max-w-none select-none ${
        tone === "dark" ? "bg-white/[0.07]" : "bg-[#E4E4DE]"
      } ${loaded ? "" : "shot-loading"} ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Galeri: panggung gambar + deretan thumbnail berlabel                */
/* ------------------------------------------------------------------ */

export function ScreenGallery({ project }: { project: ProjectItem }) {
  const screens = project.screens;
  const total = screens.length;
  const [[idx, dir], setPage] = useState<[number, number]>([0, 0]);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  const screen = screens[idx] ?? screens[0];

  const go = useCallback(
    (target: number) =>
      setPage(([cur]) => {
        const n = (target + total) % total;
        return [n, n === cur ? 0 : n > cur ? 1 : -1];
      }),
    [total]
  );
  const prev = useCallback(() => setPage(([cur]) => [(cur - 1 + total) % total, -1]), [total]);
  const next = useCallback(() => setPage(([cur]) => [(cur + 1) % total, 1]), [total]);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => setMounted(true), []);

  // Unduh semua tampilan lebih dulu begitu galeri mendekati layar.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          screens.forEach((s) => preloadShot(s, STAGE_SIZES));
          io.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [screens]);

  const onDragStart = () => {
    dragged.current = true;
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.15;
    if (swipe < -60) next();
    else if (swipe > 60) prev();
  };
  const openLightbox = () => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    setOpen(true);
  };

  return (
    <div ref={rootRef}>
      {/* ============ PANGGUNG ============ */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] border border-[var(--border)] bg-[var(--tray)]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={screen.id}
            custom={dir}
            variants={SLIDE}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: EASE }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onClick={openLightbox}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(true);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Perbesar tampilan ${screen.label}`}
            data-zoom
            className="absolute inset-0 p-[3.2%] cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ink)] rounded-[inherit]"
          >
            <div className="flex h-full w-full items-center justify-center [container-type:size]">
              <ShotImage
                screen={screen}
                alt={`${project.name} — ${screen.label}`}
                sizes={STAGE_SIZES}
                className="rounded-[8px] sm:rounded-[12px] ring-1 ring-black/[0.06] shadow-[0_28px_56px_-28px_rgba(18,18,16,0.38),0_3px_10px_-3px_rgba(18,18,16,0.08)]"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <StageArrow side="left" onClick={prev} />
            <StageArrow side="right" onClick={next} />
          </>
        )}
      </div>

      {/* ============ THUMBNAIL + KETERANGAN ============ */}
      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
        <div
          role="tablist"
          aria-label={`Tampilan ${project.name}`}
          className="-mx-5 flex gap-3 overflow-x-auto px-5 py-[5px] sm:mx-[-5px] sm:px-[5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {screens.map((s, i) => {
            const active = i === idx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => go(i)}
                className="group/t w-[112px] sm:w-[128px] shrink-0 text-left cursor-pointer outline-none"
              >
                <span className="relative block">
                  {active && (
                    <motion.span
                      layoutId={`thumb-ring-${project.id}`}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute -inset-[4px] rounded-[13px] border-[1.5px] border-[var(--ink)]"
                    />
                  )}
                  <span
                    className={`block aspect-[16/10] overflow-hidden rounded-[9px] bg-[#E4E4DE] ring-1 ring-black/[0.07] transition-[opacity,transform] duration-300 group-active/t:scale-[0.97] group-focus-visible/t:ring-2 group-focus-visible/t:ring-[var(--orange)] ${
                      active ? "opacity-100" : "opacity-55 group-hover/t:opacity-90"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shotSrc(s, 480)}
                      alt=""
                      width={480}
                      height={Math.round((480 * s.h) / s.w)}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                </span>
                <span
                  className={`mt-2.5 block text-[13px] font-medium leading-snug transition-colors duration-200 ${
                    active
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-muted)] group-hover/t:text-[var(--ink)]"
                  }`}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="min-w-0 lg:w-[340px] lg:shrink-0 lg:pt-1">
          <div className="flex items-center gap-3 text-[13px]">
            <span className="font-mono tabular-nums text-[var(--ink-faint)]">
              {pad(idx + 1)} / {pad(total)}
            </span>
            <span className="h-3 w-px bg-[var(--border-strong)]" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group/z inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] transition-colors hover:text-[var(--orange)] cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5 transition-transform duration-300 group-hover/z:scale-110" />
              Perbesar
            </button>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={screen.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="mt-2.5 min-h-[4.8em] text-[14.5px] leading-relaxed text-[var(--ink-muted)] lg:min-h-0"
            >
              {screen.caption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <Lightbox
                project={project}
                idx={idx}
                dir={dir}
                onClose={close}
                onPrev={prev}
                onNext={next}
                onGo={go}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

function StageArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Tampilan sebelumnya" : "Tampilan berikutnya"}
      className={`absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--ink)] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)] ring-1 ring-black/5 opacity-0 transition-[opacity,translate,scale] duration-300 group-hover:translate-x-0 group-hover:opacity-100 focus-visible:translate-x-0 focus-visible:opacity-100 hover:scale-105 active:scale-95 cursor-pointer sm:flex ${
        side === "left" ? "left-4 -translate-x-1.5" : "right-4 translate-x-1.5"
      }`}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Layar penuh                                                         */
/* ------------------------------------------------------------------ */

function Lightbox({
  project,
  idx,
  dir,
  onClose,
  onPrev,
  onNext,
  onGo,
}: {
  project: ProjectItem;
  idx: number;
  dir: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGo: (i: number) => void;
}) {
  const screens = project.screens;
  const total = screens.length;
  const screen = screens[idx];
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);

  useScrollLock(true);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    screens.forEach((s) => preloadShot(s, LIGHTBOX_SIZES));
    return () => before?.focus?.({ preventScroll: true });
  }, [screens]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  const stop = (e: MouseEvent) => e.stopPropagation();

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} — ${screen.label}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={() => {
        if (dragged.current) {
          dragged.current = false;
          return;
        }
        onClose();
      }}
      className="fixed inset-0 z-[100] flex flex-col bg-[#0F0F0E] text-white"
    >
      {/* Bilah atas */}
      <div onClick={stop} className="flex h-16 shrink-0 items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.iconSrc} alt="" className="h-8 w-8 shrink-0 object-contain" />
          <div className="min-w-0 truncate text-[14px]">
            <span className="font-semibold">{project.name}</span>
            <span className="text-white/50"> · {screen.label}</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <span className="font-mono text-[12.5px] tabular-nums text-white/50">
            {pad(idx + 1)} / {pad(total)}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup layar penuh"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,scale] hover:bg-white/20 active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      {/* Gambar */}
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={screen.id}
            custom={dir}
            variants={SLIDE}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: EASE }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={(_, info: PanInfo) => {
              const swipe = info.offset.x + info.velocity.x * 0.15;
              if (swipe < -60) onNext();
              else if (swipe > 60) onPrev();
            }}
            className="absolute inset-0 px-3 py-2 sm:px-24 sm:py-3"
          >
            <div className="flex h-full w-full items-center justify-center [container-type:size]">
              <div onClick={stop} className="contents">
                <ShotImage
                  screen={screen}
                  alt={`${project.name} — ${screen.label}`}
                  sizes={LIGHTBOX_SIZES}
                  eager
                  tone="dark"
                  className="rounded-[10px] sm:rounded-[14px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Tampilan sebelumnya"
              className="absolute left-6 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,scale] hover:bg-white/20 active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Tampilan berikutnya"
              className="absolute right-6 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,scale] hover:bg-white/20 active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Keterangan + thumbnail */}
      <div onClick={stop} className="shrink-0 px-4 pb-5 pt-4 sm:pb-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={screen.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="mx-auto min-h-[3.2em] max-w-2xl text-center text-[14px] leading-relaxed text-white/70"
          >
            {screen.caption}
          </motion.p>
        </AnimatePresence>
        {total > 1 && (
          <div className="mt-3 flex justify-center gap-2.5 overflow-x-auto py-[4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {screens.map((s, i) => {
              const active = i === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onGo(i)}
                  aria-label={s.label}
                  aria-current={active}
                  className="relative w-[64px] sm:w-[76px] shrink-0 cursor-pointer outline-none"
                >
                  {active && (
                    <motion.span
                      layoutId={`lb-ring-${project.id}`}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute -inset-[3px] rounded-[9px] border-[1.5px] border-white"
                    />
                  )}
                  <span
                    className={`block aspect-[16/10] overflow-hidden rounded-[6px] bg-white/10 transition-opacity duration-300 ${
                      active ? "opacity-100" : "opacity-40 hover:opacity-80"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shotSrc(s, 480)}
                      alt=""
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
