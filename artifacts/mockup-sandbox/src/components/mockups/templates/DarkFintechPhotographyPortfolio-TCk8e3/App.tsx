import { useState, useRef } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Aperture,
  Vault,
  GitBranch,
  Clock,
  Scan,
  Sparkles,
  CircleDot,
} from 'lucide-react';
import { motion } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  HEARTH — a neobank that keeps memories, not just money.           */
/*  Feature announcement: "The Heirloom Ledger"                        */
/*  Told as a photography studio archive.                              */
/* ------------------------------------------------------------------ */

const archive = [
  {
    id: 'PLATE.014',
    img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900&h=1100&fit=crop',
    title: 'Sunday at Nonna’s',
    year: '1987 → 2031',
    note: 'The first deposit she ever made was for this table.',
    hash: '0x4e7a…f2c1',
    tone: 'terracotta',
  },
  {
    id: 'PLATE.022',
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=900&h=1100&fit=crop',
    title: 'Father’s Rolleiflex',
    year: '1962 → 2024',
    note: 'Appraised, insured, and willed — in one tap.',
    hash: '0x91bd…03ae',
    tone: 'sage',
  },
  {
    id: 'PLATE.031',
    img: 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?w=900&h=1100&fit=crop',
    title: 'Hands That Built It',
    year: '1974 → ∞',
    note: 'Three generations on a single ledger line.',
    hash: '0x77c0…9d5b',
    tone: 'terracotta',
  },
  {
    id: 'PLATE.038',
    img: 'https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=900&h=1100&fit=crop',
    title: 'The Shoebox Archive',
    year: '1991 → 2026',
    note: 'Every photograph now carries its own balance.',
    hash: '0xa31f…6e88',
    tone: 'sage',
  },
  {
    id: 'PLATE.047',
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&h=1100&fit=crop',
    title: 'Her First Paycheck',
    year: '2003 → 2053',
    note: 'Sealed in a vault that opens on her daughter’s 18th.',
    hash: '0x5dd2…b407',
    tone: 'terracotta',
  },
  {
    id: 'PLATE.056',
    img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=900&h=1100&fit=crop',
    title: 'Harvest, Recorded',
    year: '1968 → 2030',
    note: 'The orchard pays its own descendants now.',
    hash: '0xee09…12fa',
    tone: 'sage',
  },
];

const timeline = [
  {
    year: '1962',
    label: 'THE NEGATIVE',
    copy: 'A family opens its first passbook account. The teller stamps it by hand. We kept the stamp.',
    metric: '£4.10 first deposit',
  },
  {
    year: '1987',
    label: 'THE PRINT',
    copy: 'Photographs and pay slips share the same shoebox. Value and memory were never separate things.',
    metric: '2,400 plates archived',
  },
  {
    year: '2009',
    label: 'THE SCAN',
    copy: 'Everything goes digital — and somehow feels lighter than it should. We wanted the weight back.',
    metric: '1.2M files migrated',
  },
  {
    year: '2024',
    label: 'THE LEDGER',
    copy: 'Hearth launches the Heirloom Ledger: every transaction can hold an image, a voice note, a reason.',
    metric: '180k vaults opened',
  },
  {
    year: '2031',
    label: 'THE INHERITANCE',
    copy: 'Vaults begin to unseal for the next generation. Interest accrued. Memory intact.',
    metric: 'projected · 7 yrs',
  },
];

const features = [
  {
    icon: Vault,
    code: 'F.04 / A',
    title: 'Memory Vaults',
    copy: 'Lock funds to a photograph, a letter, a recording. The vault unseals on a date — or a person — you choose.',
  },
  {
    icon: GitBranch,
    code: 'F.04 / B',
    title: 'Generational Transfer',
    copy: 'Route savings down your family tree with one gesture. No probate. No paperwork. Just lineage.',
  },
  {
    icon: Aperture,
    code: 'F.04 / C',
    title: 'Annotated Transactions',
    copy: 'Every payment can carry a frame. Ten years from now, you’ll know exactly why it mattered.',
  },
];

function HScroll({ children, ariaLabel }) {
  const ref = useRef(null);
  const scrollBy = (dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 480, behavior: 'smooth' });
  };
  return (
    <div className="relative group/rail">
      <div
        ref={ref}
        aria-label={ariaLabel}
        className="hearth-rail flex gap-6 overflow-x-auto pb-8 px-6 md:px-16 snap-x snap-mandatory"
      >
        {children}
      </div>
      <div className="hidden md:flex absolute -top-[72px] right-16 gap-2">
        <button
          onClick={() => scrollBy(-1)}
          className="rail-btn h-11 w-11 grid place-items-center border border-[#3a352e] text-[#cdbfa3] hover:border-[#d88a5f] hover:text-[#d88a5f] transition-colors duration-300"
          aria-label="scroll left"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => scrollBy(1)}
          className="rail-btn h-11 w-11 grid place-items-center border border-[#3a352e] text-[#cdbfa3] hover:border-[#d88a5f] hover:text-[#d88a5f] transition-colors duration-300"
          aria-label="scroll right"
        >
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div className="hearth-root min-h-screen bg-[#100e0c] text-[#e8dec9] antialiased overflow-x-hidden selection:bg-[#d88a5f] selection:text-[#100e0c]">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=JetBrains+Mono:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .hearth-root { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 40, 'wght' 360; }
            .mono { font-family: 'JetBrains Mono', monospace; letter-spacing: 0.14em; }

            /* Variable weight hover animation */
            .vf {
              font-variation-settings: 'opsz' 144, 'wght' 320;
              transition: font-variation-settings 0.65s cubic-bezier(.19,1,.22,1), letter-spacing 0.65s cubic-bezier(.19,1,.22,1), color 0.4s;
            }
            .vf:hover { font-variation-settings: 'opsz' 144, 'wght' 700; }
            .vf-link {
              font-variation-settings: 'opsz' 60, 'wght' 380;
              transition: font-variation-settings 0.5s cubic-bezier(.19,1,.22,1), color 0.35s;
            }
            .vf-link:hover { font-variation-settings: 'opsz' 60, 'wght' 800; color: #d88a5f; }
            .vf-card {
              font-variation-settings: 'opsz' 100, 'wght' 380;
              transition: font-variation-settings 0.6s cubic-bezier(.19,1,.22,1);
            }
            .group\\/plate:hover .vf-card, .vf-card:hover { font-variation-settings: 'opsz' 100, 'wght' 680; }

            /* Glow + scanline atmosphere */
            .ember-glow {
              background: radial-gradient(closest-side, rgba(216,138,95,0.55), rgba(216,138,95,0.12) 55%, transparent 75%);
              filter: blur(40px);
              animation: pulse 7s ease-in-out infinite;
            }
            .sage-glow {
              background: radial-gradient(closest-side, rgba(156,175,136,0.4), rgba(156,175,136,0.08) 55%, transparent 75%);
              filter: blur(50px);
              animation: pulse 9s ease-in-out infinite reverse;
            }
            @keyframes pulse { 0%,100% { opacity: .65; transform: scale(1);} 50% { opacity: 1; transform: scale(1.08);} }

            .scanlines::after {
              content: '';
              position: absolute; inset: 0;
              background: repeating-linear-gradient(to bottom, rgba(232,222,201,0.025) 0px, rgba(232,222,201,0.025) 1px, transparent 1px, transparent 4px);
              pointer-events: none;
              mix-blend-mode: overlay;
            }
            .grain::before {
              content: '';
              position: fixed; inset: -50%;
              width: 200%; height: 200%;
              background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
              opacity: 0.05;
              pointer-events: none;
              animation: grainShift 1.2s steps(4) infinite;
              z-index: 60;
            }
            @keyframes grainShift { 0%{transform:translate(0,0)} 25%{transform:translate(-2%,1%)} 50%{transform:translate(1%,-1.5%)} 75%{transform:translate(-1%,2%)} 100%{transform:translate(0,0)} }

            /* horizontal rails */
            .hearth-rail { scrollbar-width: thin; scrollbar-color: #d88a5f #1c1813; }
            .hearth-rail::-webkit-scrollbar { height: 3px; }
            .hearth-rail::-webkit-scrollbar-track { background: #1c1813; }
            .hearth-rail::-webkit-scrollbar-thumb { background: linear-gradient(90deg, #d88a5f, #9caf88); }

            .plate-img { filter: sepia(0.35) contrast(1.02) saturate(0.8) brightness(0.92); transition: filter 0.7s ease, transform 1.4s cubic-bezier(.19,1,.22,1); }
            .group\\/plate:hover .plate-img { filter: sepia(0.1) contrast(1.05) saturate(1) brightness(1); transform: scale(1.04); }

            .glow-edge { box-shadow: 0 0 0 1px rgba(216,138,95,0.0), 0 0 60px -20px rgba(216,138,95,0); transition: box-shadow .6s ease; }
            .group\\/plate:hover .glow-edge { box-shadow: 0 0 0 1px rgba(216,138,95,0.45), 0 0 70px -12px rgba(216,138,95,0.5); }
            .glow-edge-sage { box-shadow: 0 0 0 1px rgba(156,175,136,0), 0 0 60px -20px rgba(156,175,136,0); transition: box-shadow .6s ease; }
            .group\\/plate:hover .glow-edge-sage { box-shadow: 0 0 0 1px rgba(156,175,136,0.45), 0 0 70px -12px rgba(156,175,136,0.45); }

            .tick-line { background: linear-gradient(90deg, transparent, #d88a5f 30%, #9caf88 70%, transparent); height: 1px; }

            @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            .marquee-track { animation: marquee 40s linear infinite; }

            @keyframes blink { 0%,100% {opacity:1} 50% {opacity:.2} }
            .blink { animation: blink 2.4s ease-in-out infinite; }

            .rail-btn { border-radius: 2px; background: rgba(20,17,14,0.7); backdrop-filter: blur(6px); }
            input::placeholder { color: #6e6557; }
          `,
        }}
      />

      <div className="grain" />

      {/* ---------------- NAV ---------------- */}
      <header className="relative z-20 flex items-center justify-between px-6 md:px-16 py-7 border-b border-[#26211b]">
        <div className="flex items-center gap-4">
          <div className="relative h-9 w-9 grid place-items-center border border-[#d88a5f]/60">
            <Aperture size={17} className="text-[#d88a5f]" strokeWidth={1.5} />
            <span className="absolute -inset-1 ember-glow opacity-40 -z-10" />
          </div>
          <div className="leading-none">
            <p className="vf text-xl tracking-tight cursor-default">Hearth</p>
            <p className="mono text-[9px] text-[#8a7e6a] mt-1">STUDIO ARCHIVE · BANKING DIVISION</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-10 text-[15px]">
          {['Archive', 'The Ledger', 'Lineage', 'Studio'].map((l) => (
            <a key={l} href="#" className="vf-link cursor-pointer">
              {l}
            </a>
          ))}
        </nav>
        <button className="mono text-[10px] flex items-center gap-2 border border-[#3a352e] px-5 py-3 text-[#e8dec9] hover:border-[#9caf88] hover:text-[#9caf88] transition-colors duration-300">
          OPEN A VAULT <ArrowUpRight size={13} strokeWidth={1.5} />
        </button>
      </header>

      {/* ---------------- HERO ---------------- */}
      <section className="relative scanlines overflow-hidden">
        <div className="absolute top-[-180px] right-[-120px] h-[560px] w-[560px] ember-glow rounded-full" />
        <div className="absolute bottom-[-220px] left-[-160px] h-[520px] w-[520px] sage-glow rounded-full" />

        {/* faint grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#e8dec9 1px, transparent 1px), linear-gradient(90deg, #e8dec9 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        <div className="relative px-6 md:px-16 pt-20 md:pt-28 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="flex items-center gap-3 mono text-[10px] text-[#9caf88]"
          >
            <CircleDot size={11} className="blink" />
            FEATURE RELEASE 04 — TRANSMITTING FROM THE DARKROOM
            <span className="text-[#6e6557]">/ 19:47:03 GMT</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
            className="mt-10 max-w-5xl"
          >
            <span className="vf block text-[13vw] md:text-[7.2vw] leading-[0.95] tracking-[-0.02em] cursor-default">
              The Heirloom
            </span>
            <span className="vf block text-[13vw] md:text-[7.2vw] leading-[0.95] tracking-[-0.02em] italic text-[#d88a5f] cursor-default">
              Ledger.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 grid md:grid-cols-12 gap-10 items-end"
          >
            <p className="md:col-span-5 text-lg md:text-xl leading-relaxed text-[#cdbfa3]" style={{ fontVariationSettings: "'opsz' 30, 'wght' 340" }}>
              Money has always carried memory — we just stopped developing the film. Beginning this
              spring, every Hearth account can hold photographs, voices, and intentions alongside its
              balance. Sealed today. Inherited tomorrow.
            </p>
            <div className="md:col-span-4 mono text-[10px] text-[#8a7e6a] space-y-2 border-l border-[#3a352e] pl-5">
              <p>EXPOSURE ........... 1962 — 2031</p>
              <p>EMULSION ........... TERRACOTTA / SAGE</p>
              <p>VAULTS SEALED ...... 184,209</p>
              <p>LEDGER INTEGRITY ... <span className="text-[#9caf88]">100.000%</span></p>
            </div>
            <div className="md:col-span-3 flex md:justify-end">
              <button className="group flex items-center gap-3 bg-[#d88a5f] text-[#100e0c] px-7 py-4 mono text-[11px] hover:bg-[#e8a578] transition-colors duration-300 shadow-[0_0_50px_-10px_rgba(216,138,95,0.6)]">
                JOIN THE WAITLIST
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* marquee */}
        <div className="relative border-y border-[#26211b] py-3 overflow-hidden">
          <div className="marquee-track flex whitespace-nowrap mono text-[10px] text-[#8a7e6a] gap-12">
            {[...Array(2)].map((_, i) => (
              <span key={i} className="flex gap-12">
                {[
                  'SAVE WHAT YOU CANNOT REPLACE',
                  '◆',
                  'INTEREST ACCRUES — SO DOES MEANING',
                  '◆',
                  'YOUR GRANDCHILDREN WILL READ THIS LEDGER',
                  '◆',
                  'EST. AROUND A KITCHEN TABLE, 1962',
                  '◆',
                  'FDIC INSURED · MEMORY UNINSURABLE',
                  '◆',
                ].map((t, j) => (
                  <span key={j} className={t === '◆' ? 'text-[#d88a5f]' : ''}>
                    {t}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ARCHIVE RAIL ---------------- */}
      <section className="relative pt-24 pb-10">
        <div className="px-6 md:px-16 mb-14 flex items-end justify-between">
          <div>
            <p className="mono text-[10px] text-[#9caf88] mb-4">01 / THE CONTACT SHEET — DRAG SIDEWAYS</p>
            <h2 className="vf text-4xl md:text-6xl tracking-tight cursor-default max-w-2xl">
              An archive of moments, <span className="italic text-[#d88a5f]">now collateral.</span>
            </h2>
          </div>
        </div>

        <HScroll ariaLabel="archive of moments">
          {archive.map((p, i) => (
            <motion.figure
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="group/plate relative shrink-0 w-[78vw] sm:w-[420px] snap-start cursor-pointer"
            >
              <div className={`relative overflow-hidden ${p.tone === 'sage' ? 'glow-edge-sage' : 'glow-edge'} bg-[#1a1611]`}>
                <img src={p.img} alt={p.title} className="plate-img w-full h-[480px] object-cover" />
                {/* HUD overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-4 left-4 mono text-[9px] text-[#e8dec9]/80 bg-[#100e0c]/60 backdrop-blur px-2 py-1 border border-[#e8dec9]/10">
                    {p.id}
                  </div>
                  <div className="absolute top-4 right-4 mono text-[9px] text-[#9caf88] bg-[#100e0c]/60 backdrop-blur px-2 py-1 border border-[#9caf88]/20 flex items-center gap-1.5">
                    <Scan size={10} /> SEALED
                  </div>
                  <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#100e0c] via-[#100e0c]/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="vf-card text-2xl text-[#f2ead9]">{p.title}</p>
                      <p className="mono text-[9px] text-[#cdbfa3]/70 mt-1">{p.year}</p>
                    </div>
                    <p className={`mono text-[9px] ${p.tone === 'sage' ? 'text-[#9caf88]' : 'text-[#d88a5f]'}`}>{p.hash}</p>
                  </div>
                  {/* corner ticks */}
                  <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#e8dec9]/30" />
                  <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#e8dec9]/30" />
                  <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#e8dec9]/30" />
                  <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#e8dec9]/30" />
                </div>
              </div>
              <figcaption className="mt-4 flex items-start justify-between gap-6">
                <p className="text-sm text-[#a89a82] leading-relaxed max-w-[85%]" style={{ fontVariationSettings: "'opsz' 20, 'wght' 340" }}>
                  {p.note}
                </p>
                <ArrowUpRight size={16} className="mt-1 text-[#6e6557] group-hover/plate:text-[#d88a5f] transition-colors" />
              </figcaption>
            </motion.figure>
          ))}
          {/* end card */}
          <div className="shrink-0 w-[300px] snap-start flex items-center justify-center border border-dashed border-[#3a352e] text-center px-8">
            <div>
              <Sparkles size={20} className="mx-auto text-[#9caf88] mb-4" />
              <p className="vf text-2xl">Your plate goes here.</p>
              <p className="mono text-[9px] text-[#8a7e6a] mt-3">PLATE.057 — RESERVED FOR YOU</p>
            </div>
          </div>
        </HScroll>
      </section>

      <div className="px-6 md:px-16"><div className="tick-line w-full opacity-50" /></div>

      {/* ---------------- FEATURES ---------------- */}
      <section className="relative px-6 md:px-16 py-24 scanlines">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[720px] sage-glow rounded-full opacity-50" />
        <p className="mono text-[10px] text-[#d88a5f] mb-4">02 / WHAT SHIPS THIS SPRING</p>
        <h2 className="vf text-4xl md:text-6xl tracking-tight max-w-3xl cursor-default">
          Three instruments for keeping <span className="italic text-[#9caf88]">what matters.</span>
        </h2>

        <div className="relative mt-16 grid md:grid-cols-3 gap-px bg-[#26211b] border border-[#26211b]">
          {features.map((f, i) => {
            const Icon = f.icon;
            const active = activeFeature === i;
            return (
              <button
                key={f.code}
                onMouseEnter={() => setActiveFeature(i)}
                onClick={() => setActiveFeature(i)}
                className={`text-left p-8 md:p-10 transition-colors duration-500 relative ${
                  active ? 'bg-[#171310]' : 'bg-[#100e0c] hover:bg-[#14110e]'
                }`}
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="mono text-[10px] text-[#8a7e6a]">{f.code}</span>
                  <div
                    className={`h-10 w-10 grid place-items-center border transition-all duration-500 ${
                      active
                        ? 'border-[#d88a5f] text-[#d88a5f] shadow-[0_0_30px_-6px_rgba(216,138,95,0.7)]'
                        : 'border-[#3a352e] text-[#8a7e6a]'
                    }`}
                  >
                    <Icon size={17} strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="vf text-3xl mb-4">{f.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#a89a82]" style={{ fontVariationSettings: "'opsz' 20, 'wght' 340" }}>
                  {f.copy}
                </p>
                <div
                  className={`mt-8 h-[2px] transition-all duration-700 ${
                    active ? 'w-full bg-gradient-to-r from-[#d88a5f] to-[#9caf88]' : 'w-8 bg-[#3a352e]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------------- TIMELINE RAIL ---------------- */}
      <section className="relative pt-10 pb-24">
        <div className="px-6 md:px-16 mb-14">
          <p className="mono text-[10px] text-[#9caf88] mb-4">03 / DEVELOPING SINCE 1962 — KEEP SCROLLING SIDEWAYS</p>
          <h2 className="vf text-4xl md:text-6xl tracking-tight cursor-default">
            Heritage, <span className="italic text-[#d88a5f]">version-controlled.</span>
          </h2>
        </div>

        <HScroll ariaLabel="heritage timeline">
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="group/plate shrink-0 w-[80vw] sm:w-[380px] snap-start border border-[#26211b] bg-[#13100d] p-9 relative overflow-hidden hover:border-[#9caf88]/40 transition-colors duration-500"
            >
              <span className="absolute -top-12 -right-12 h-40 w-40 ember-glow rounded-full opacity-0 group-hover/plate:opacity-60 transition-opacity duration-700" />
              <div className="flex items-center justify-between mono text-[10px] text-[#8a7e6a] mb-12">
                <span className="flex items-center gap-2">
                  <Clock size={11} /> {t.label}
                </span>
                <span>{String(i + 1).padStart(2, '0')} / 05</span>
              </div>
              <p className="vf-card text-[64px] leading-none text-[#f2ead9]">{t.year}</p>
              <p className="mt-7 text-[15px] leading-relaxed text-[#a89a82]" style={{ fontVariationSettings: "'opsz' 20, 'wght' 340" }}>
                {t.copy}
              </p>
              <div className="mt-9 pt-5 border-t border-[#26211b] flex items-center justify-between">
                <span className="mono text-[10px] text-[#9caf88]">{t.metric}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#d88a5f] shadow-[0_0_12px_2px_rgba(216,138,95,0.6)]" />
              </div>
            </motion.div>
          ))}
        </HScroll>
      </section>

      {/* ---------------- CTA / FOOTER ---------------- */}
      <section className="relative border-t border-[#26211b] scanlines overflow-hidden">
        <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 h-[420px] w-[680px] ember-glow rounded-full opacity-60" />
        <div className="relative px-6 md:px-16 py-24 md:py-32 text-center">
          <p className="mono text-[10px] text-[#9caf88] mb-6 flex items-center justify-center gap-2">
            <CircleDot size={11} className="blink" /> WAITLIST OPEN — COHORT 04
          </p>
          <h2 className="vf text-[11vw] md:text-[5.4vw] leading-[1] tracking-tight max-w-4xl mx-auto cursor-default">
            Begin the album your <span className="italic text-[#d88a5f]">great-grandchildren</span> will open.
          </h2>

          <div className="mt-14 max-w-md mx-auto">
            {!joined ? (
              <div className="flex border border-[#3a352e] focus-within:border-[#d88a5f] transition-colors bg-[#14110e]">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena.morandi@familytrust.co"
                  className="flex-1 bg-transparent px-5 py-4 mono text-[12px] text-[#e8dec9] outline-none"
                />
                <button
                  onClick={() => email.includes('@') && setJoined(true)}
                  className="px-6 bg-[#d88a5f] text-[#100e0c] mono text-[11px] hover:bg-[#e8a578] transition-colors"
                >
                  SEAL IT
                </button>
              </div>
            ) : (
              <div className="border border-[#9caf88]/50 bg-[#13160f] py-4 mono text-[11px] text-[#9caf88] shadow-[0_0_50px_-12px_rgba(156,175,136,0.6)]">
                ◆ VAULT RESERVED — WELCOME TO THE FAMILY LEDGER
              </div>
            )}
            <p className="mono text-[9px] text-[#6e6557] mt-4">
              NO SPAM. ONLY DEVELOPMENTS. UNSUBSCRIBE LIKE IT’S 1987 — A SINGLE LETTER.
            </p>
          </div>
        </div>

        <footer className="relative border-t border-[#26211b] px-6 md:px-16 py-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex items-center gap-3">
            <Aperture size={15} className="text-[#d88a5f]" strokeWidth={1.5} />
            <p className="vf text-lg cursor-default">Hearth</p>
            <p className="mono text-[9px] text-[#6e6557]">© 1962–2024 HEARTH FINANCIAL STUDIO, N.A.</p>
          </div>
          <div className="flex gap-8 text-sm">
            {['Disclosures', 'Darkroom Notes', 'Careers', 'Press Kit'].map((l) => (
              <a key={l} href="#" className="vf-link cursor-pointer text-[#a89a82]">
                {l}
              </a>
            ))}
          </div>
          <p className="mono text-[9px] text-[#6e6557]">MEMBER FDIC · MEMORIES NOT FDIC INSURED</p>
        </footer>
      </section>
    </div>
  );
}