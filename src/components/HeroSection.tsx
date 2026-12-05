"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { AUTHOR, type ProjectId } from "@/data/projects";
import { BELITUNG_TIMUR, KECAMATAN, type Garis } from "@/data/belitung-map";

interface HeroSectionProps {
  onJumpProject: (id: ProjectId) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const RIGHT_ICON_CLUSTER: {
  id: ProjectId;
  name: string;
  src: string;
  posClass: string;
  rotate: number;
  hoverRotate: number;
}[] = [
  {
    id: "sikap",
    name: "SIKAP",
    src: "/assets/sikap/sikap-icon.svg",
    posClass: "left-0 top-0 z-10",
    rotate: -10,
    hoverRotate: -3,
  },
  {
    id: "alita",
    name: "ALITA",
    src: "/assets/alita/icon-512.png",
    posClass: "left-[42px] top-[16px] z-20",
    rotate: 8,
    hoverRotate: 2,
  },
  {
    id: "brs",
    name: "Otomasi BRS",
    src: "/assets/brs/ikon-1024.png",
    posClass: "left-[86px] top-[2px] z-30",
    rotate: -6,
    hoverRotate: 0,
  },
  {
    id: "kcda",
    name: "Otomasi KCDA",
    src: "/assets/kcda/ikon-1024.png",
    posClass: "left-[126px] top-[20px] z-40",
    rotate: 11,
    hoverRotate: 4,
  },
];

/* Project real Belitung coordinates [lng, lat] from ALITA into a crisp 160x112 SVG map */
const MIN_LNG = 107.3;
const MAX_LNG = 108.12;
const MIN_LAT = -3.27;
const MAX_LAT = -2.49;

function projectPt([lng, lat]: [number, number]): [number, number] {
  const x = ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * 160;
  const y = ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * 112;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function toPath(rings: Garis[]): string {
  return rings
    .map((ring) => {
      if (!ring.length) return "";
      const pts = ring.map(projectPt);
      return `M${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map((p) => `L${p[0]} ${p[1]}`).join(" ") + " Z";
    })
    .join(" ");
}

function RealAlitaBelitungMap() {
  const { kecPaths, beltimPath, beacons } = useMemo(() => {
    const kec = KECAMATAN.map((k) => ({
      nama: k.nama,
      d: toPath(k.poligon),
    }));
    const bt = toPath(BELITUNG_TIMUR);
    const pts: { label: string; pt: [number, number]; main?: boolean; delay: number }[] = [
      { label: "Tanjungpandan", pt: projectPt([107.6403, -2.7412]), main: true, delay: 0 },
      { label: "Sijuk", pt: projectPt([107.725, -2.61]), delay: 0.55 },
      { label: "Selat Nasik", pt: projectPt([107.43, -2.875]), delay: 1.0 },
    ];
    return { kecPaths: kec, beltimPath: bt, beacons: pts };
  }, []);

  return (
    <div className="relative h-full w-full bg-[#EAEBE6] overflow-hidden select-none">
      <svg viewBox="0 0 160 112" className="h-full w-full" aria-hidden="true">
        <path
          d="M0 28H160M0 56H160M0 84H160M40 0V112M80 0V112M120 0V112"
          stroke="#DCDDD5"
          strokeWidth="0.6"
        />
        <path d={beltimPath} fill="#E1E2DA" stroke="#C9CAC1" strokeWidth="0.5" />
        {kecPaths.map((k) => (
          <path
            key={k.nama}
            d={k.d}
            fill="#F7F7F2"
            stroke="#9FA198"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
        ))}
        <path
          d={`M${beacons[2].pt[0]} ${beacons[2].pt[1]} L${beacons[0].pt[0]} ${beacons[0].pt[1]} L${beacons[1].pt[0]} ${beacons[1].pt[1]}`}
          stroke="#E51B06"
          strokeWidth="0.9"
          strokeDasharray="2.5 2"
          fill="none"
          opacity="0.6"
        />
      </svg>

      {beacons.map((b) => (
        <div
          key={b.label}
          style={{
            left: `${(b.pt[0] / 160) * 100}%`,
            top: `${(b.pt[1] / 112) * 100}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <motion.span
            animate={{ scale: [1, b.main ? 3.2 : 2.5], opacity: [0.7, 0] }}
            transition={{
              duration: b.main ? 1.7 : 2.1,
              repeat: Infinity,
              ease: "easeOut",
              delay: b.delay,
            }}
            className="absolute inset-0 rounded-full bg-[#E51B06]"
          />
          {b.main && (
            <motion.span
              animate={{ scale: [1, 2.1], opacity: [0.5, 0] }}
              transition={{
                duration: 1.7,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.45,
              }}
              className="absolute inset-0 rounded-full bg-[#E51B06]"
            />
          )}
          <span
            className={`relative block rounded-full bg-[#E51B06] ring-white shadow-xs ${
              b.main ? "h-2.5 w-2.5 ring-[1.5px]" : "h-1.5 w-1.5 ring-1"
            }`}
          />
        </div>
      ))}

      <div className="absolute top-1.5 left-2 font-mono text-[6.5px] font-semibold uppercase tracking-wider text-[#5E5F57]">
        BELITUNG · GPS
      </div>
    </div>
  );
}

export function HeroSection({ onJumpProject }: HeroSectionProps) {
  const [toggleOn, setToggleOn] = useState(true);
  const [hoveredCard, setHoveredCard] = useState<ProjectId | null>(null);

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-4.5rem)] flex flex-col items-center justify-center px-4 sm:px-8 pt-6 pb-16 sm:pb-24 overflow-hidden paper-grain"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* ================= 3-LINE SCULPTURAL HEADLINE ================= */}
        <div className="relative select-none flex flex-col items-center">
          {/* LINE 1 (z-30 so enlarged KCDA & BRS tuck cleanly BEHIND "Build"): "Build work" + Tactile Green Toggle Pill */}
          <div className="relative z-30 flex items-center justify-center gap-3 sm:gap-5 pointer-events-none">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-condensed font-extrabold text-[3.5rem] sm:text-[5.3rem] md:text-[6.45rem] leading-[0.94] tracking-[-0.045em] text-[var(--ink)]"
            >
              Build work
            </motion.h1>

            {/* Interactive 3D Tactile Toggle */}
            <motion.button
              type="button"
              onClick={() => setToggleOn((v) => !v)}
              aria-label="Sakelar interaktif"
              initial={{ opacity: 0, scale: 0.75, rotate: 24 }}
              animate={{ opacity: 1, scale: 1, rotate: 16 }}
              whileHover={{ scale: 1.07, rotate: 12 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.12 }}
              className={`pointer-events-auto hidden sm:flex items-center w-[88px] md:w-[108px] h-[46px] md:h-[56px] rounded-full p-1.5 cursor-pointer transition-colors duration-300 ${
                toggleOn ? "tactile-toggle" : "tactile-toggle-off"
              }`}
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 460, damping: 28 }}
                className={`h-[34px] w-[34px] md:h-[42px] md:w-[42px] rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.22)] ${
                  toggleOn ? "ml-0" : "ml-auto"
                }`}
              />
            </motion.button>
          </div>

          {/* LINE 2: [Enlarged KCDA Cover + BRS Infographic tucking behind "Build" + Pulsing ALITA Map] + "simplicity to" */}
          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 mt-4 sm:mt-2.5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
              className="relative w-[290px] sm:w-[320px] md:w-[348px] h-[112px] sm:h-[122px] md:h-[132px] flex items-center justify-center"
            >
              {/* 1. Left (enlarged, rising artfully behind "Build"): Real Publikasi Cover Buku KCDA */}
              <motion.button
                type="button"
                onClick={() => onJumpProject("kcda")}
                onMouseEnter={() => setHoveredCard("kcda")}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 20, rotate: -18 }}
                animate={{
                  opacity: hoveredCard && hoveredCard !== "kcda" ? 0.88 : 1,
                  y: hoveredCard === "kcda" ? -12 : 0,
                  rotate: hoveredCard === "kcda" ? -6 : -14,
                  scale: hoveredCard === "kcda" ? 1.08 : 1,
                  zIndex: hoveredCard === "kcda" ? 60 : 10,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: hoveredCard ? 0 : 0.14 }}
                title="Otomasi KCDA — Publikasi Kecamatan Dalam Angka"
                className="absolute left-[-8px] sm:left-[-14px] top-[-22px] sm:top-[-32px] w-[96px] sm:w-[108px] md:w-[118px] aspect-[504/715] rounded-[12px] overflow-hidden border border-black/10 bg-white shadow-[0_20px_36px_-10px_rgba(0,0,0,0.22)] cursor-pointer focus:outline-none"
              >
                <img
                  src="/assets/kcda/cover-tanjungpandan.jpg"
                  alt="Cover Buku Kecamatan Tanjungpandan Dalam Angka"
                  className="h-full w-full object-cover"
                />
              </motion.button>

              {/* 2. Center (enlarged, tucking cleanly behind "Build"): Real Infografis Hasil Otomasi BRS */}
              <motion.button
                type="button"
                onClick={() => onJumpProject("brs")}
                onMouseEnter={() => setHoveredCard("brs")}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 20, rotate: -6 }}
                animate={{
                  opacity: hoveredCard && hoveredCard !== "brs" ? 0.9 : 1,
                  y: hoveredCard === "brs" ? -12 : 0,
                  rotate: hoveredCard === "brs" ? 0 : -5,
                  scale: hoveredCard === "brs" ? 1.08 : 1,
                  zIndex: hoveredCard === "brs" ? 60 : 20,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: hoveredCard ? 0 : 0.2 }}
                title="Otomasi BRS — Infografis Inflasi Tanjung Pandan"
                className="absolute left-[72px] sm:left-[78px] top-[-32px] sm:top-[-44px] w-[104px] sm:w-[116px] md:w-[126px] aspect-[1225/1730] rounded-[12px] overflow-hidden border border-black/10 bg-white shadow-[0_22px_40px_-10px_rgba(0,0,0,0.25)] cursor-pointer focus:outline-none"
              >
                <img
                  src="/assets/brs/template.jpg"
                  alt="Infografis Inflasi Tanjung Pandan — Otomasi BRS"
                  className="h-full w-full object-cover object-top"
                />
              </motion.button>

              {/* 3. Right Foreground: Real ALITA Belitung Map with Live Pulsing Red GPS Dots */}
              <motion.button
                type="button"
                onClick={() => onJumpProject("alita")}
                onMouseEnter={() => setHoveredCard("alita")}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 20, rotate: 8 }}
                animate={{
                  opacity: 1,
                  y: hoveredCard === "alita" ? -10 : 6,
                  rotate: hoveredCard === "alita" ? 1 : 5,
                  scale: hoveredCard === "alita" ? 1.07 : 1,
                  zIndex: hoveredCard === "alita" ? 60 : 35,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: hoveredCard ? 0 : 0.26 }}
                title="ALITA — Peta Geotag Kabupaten Belitung"
                className="absolute right-[-4px] top-[14px] sm:top-[18px] w-[152px] sm:w-[168px] md:w-[180px] h-[98px] sm:h-[108px] md:h-[114px] rounded-[13px] overflow-hidden border border-[#C6C7BF] bg-[#EAEBE6] shadow-[0_22px_40px_-10px_rgba(0,0,0,0.28)] cursor-pointer focus:outline-none"
              >
                <RealAlitaBelitungMap />
              </motion.button>
            </motion.div>

            {/* "simplicity to" */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
              className="relative z-30 font-condensed font-extrabold text-[3.5rem] sm:text-[5.3rem] md:text-[6.45rem] leading-[0.94] tracking-[-0.045em] text-[var(--ink)]"
            >
              simplicity to
            </motion.div>
          </div>

          {/* LINE 3: "perfection" + Real Full-Bleed App Icons Cluster */}
          <div className="relative z-30 flex items-center justify-center gap-4 sm:gap-7 mt-1.5">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.2, ease: EASE }}
              className="font-condensed font-extrabold text-[3.8rem] sm:text-[5.7rem] md:text-[6.85rem] leading-[0.94] tracking-[-0.045em] text-[var(--orange)]"
            >
              perfection
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="hidden sm:block relative w-[186px] md:w-[196px] h-[86px]"
            >
              {RIGHT_ICON_CLUSTER.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => onJumpProject(item.id)}
                  title={`Buka bagian ${item.name}`}
                  initial={{ rotate: item.rotate }}
                  whileHover={{
                    y: -8,
                    scale: 1.12,
                    rotate: item.hoverRotate,
                    zIndex: 60,
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 340, damping: 20 }}
                  className={`absolute ${item.posClass} h-[56px] w-[56px] md:h-[62px] md:w-[62px] cursor-pointer focus:outline-none drop-shadow-[0_14px_22px_rgba(0,0,0,0.2)]`}
                >
                  <img
                    src={item.src}
                    alt={`Logo ${item.name}`}
                    className="h-full w-full object-contain"
                  />
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Exact User-Requested Caption */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: EASE }}
          className="mt-9 sm:mt-11 max-w-md text-[14.5px] sm:text-[15.5px] leading-relaxed text-[var(--ink-muted)]"
        >
          Dirancang oleh{" "}
          <span className="text-[var(--ink)] font-semibold">{AUTHOR.name}</span>{" "}
          untuk mengoptimalkan pekerjaan di {AUTHOR.institution}.
        </motion.p>

        {/* Refined Modern Tactile Pill CTA with Integrated Orange Arrow Orb */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
          className="mt-8"
        >
          <button
            type="button"
            onClick={() => onJumpProject("sikap")}
            className="group inline-flex items-center gap-4 rounded-full bg-[#161616] pl-7 pr-2 py-2 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(22,22,22,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222] hover:shadow-[0_18px_36px_-10px_rgba(22,22,22,0.45)] active:scale-[0.98] cursor-pointer"
          >
            <span>Lihat proyek</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--orange)] text-white transition-transform duration-300 group-hover:scale-105">
              <ArrowDown className="w-4 h-4 stroke-[2.4] transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
