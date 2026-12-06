"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { AUTHOR } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${AUTHOR.email}`;
    }
  };

  return (
    <section
      id="tentang"
      data-project-id=""
      className="border-t border-[var(--border)] py-20 sm:py-28 scroll-mt-20 md:scroll-mt-4"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="lg:col-span-7"
        >
          <div className="text-[14px] font-semibold text-[var(--ink-muted)]">Tentang</div>
          <h2 className="mt-3 font-condensed text-[2.4rem] sm:text-[3.6rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-[var(--ink)]">
            Dibuat oleh orang <br className="sm:hidden" />
            yang <span className="text-[var(--orange)]">memakainya.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="lg:col-span-5 lg:pt-9"
        >
          <p className="text-[16px] leading-[1.7] text-[var(--ink-muted)]">
            Saya <span className="font-semibold text-[var(--ink)]">{AUTHOR.name}</span>,{" "}
            {AUTHOR.role} di {AUTHOR.institution}. Keempat aplikasi di atas lahir dari pekerjaan
            rutin kantor yang selama ini dikerjakan manual — saya rancang, bangun, lalu pakai
            sendiri bersama rekan-rekan di kantor.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${AUTHOR.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] pl-5 pr-4 py-2.5 text-[14px] font-semibold text-white transition-[background-color,translate,scale] duration-300 hover:bg-black hover:-translate-y-0.5 active:scale-95"
            >
              <Mail className="h-4 w-4" />
              <span>Kirim email</span>
            </a>
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white pl-5 pr-4 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-[border-color,scale] duration-300 hover:border-[var(--ink)] active:scale-95"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="group mt-5 inline-flex items-center gap-2 text-[14px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
            aria-label={`Salin alamat email ${AUTHOR.email}`}
          >
            <span className="font-mono text-[13.5px]">{AUTHOR.email}</span>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-white transition-colors group-hover:border-[var(--border-strong)]">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="ok"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Check className="h-3.5 w-3.5 text-[var(--orange)]" strokeWidth={2.4} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[13px] font-medium text-[var(--ink)]"
                >
                  Tersalin
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
