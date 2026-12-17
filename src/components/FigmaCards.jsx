import React from 'react';
import { ASSETS } from '../data/portfolioData';

export function AdCreativeCard({ item }) {
  return (
    <article className="flex flex-col items-start gap-3 w-[275px] sm:w-[320px] shrink-0">
      <div className="gallery-print relative overflow-hidden aspect-[4/5] w-full bg-[#EAE6DF]">
        {item.kind === 'raster' && (
          <img
            src={item.image}
            alt={`${item.brand} — ${item.title}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        )}

        {item.kind === 'split' && (
          <div className="w-full h-full grid grid-cols-[43%_57%]" style={{ backgroundColor: item.leftBg }}>
            <div className="flex flex-col justify-between p-4 sm:p-5 text-[#1E1616]">
              <span className="font-[family-name:var(--font-ad)] text-[9px] tracking-[0.18em] uppercase opacity-75">
                {item.brand}
              </span>
              <div>
                <h4 className="font-[family-name:var(--font-ad)] font-bold text-xl leading-[0.98] tracking-tight">
                  {item.title}
                </h4>
                <p className="font-[family-name:var(--font-ad)] text-[9px] tracking-[0.14em] mt-2 opacity-80">
                  {item.copyLabel}
                </p>
                <p className="font-[family-name:var(--font-ad)] text-[8px] tracking-[0.1em] mt-3 whitespace-pre-line opacity-70">
                  {item.copyNote}
                </p>
              </div>
              <span className="font-[family-name:var(--font-ad)] text-[8px] tracking-[0.14em] uppercase font-semibold">
                SHOP THE COLLECTION
              </span>
            </div>
            <img
              src={item.image}
              alt={`${item.brand} — ${item.title}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {item.kind === 'cobalt' && (
          <div className="relative w-full h-full">
            <img
              src={item.image}
              alt={`${item.brand} — ${item.title}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0A1438]/20" />
            <span className="absolute top-5 left-5 font-[family-name:var(--font-ad)] text-[10px] tracking-[0.18em] text-white font-medium">
              {item.brand.toUpperCase()}
            </span>
            <div className="absolute inset-x-3 top-[43%] text-center text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              <h4 className="font-[family-name:var(--font-ad)] font-bold text-2xl tracking-wider">
                {item.title}
              </h4>
              <p className="font-[family-name:var(--font-ad)] text-[9px] tracking-[0.14em] mt-1">
                UTILITY CO-ORD SET
                <br />
                HEAVY COTTON / ZERO NOISE
              </p>
            </div>
          </div>
        )}

        {item.kind === 'd2c' && (
          <div className="relative w-full h-full">
            <img
              src={item.image}
              alt={`${item.brand} — ${item.title}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#F7F6F2]/92 px-4 py-2.5 text-center shadow-md">
              <div className="font-[family-name:var(--font-ad)] text-[8px] font-bold tracking-[0.14em] text-[#D63A3A]">
                ZAIKA ROASTERS · AMRITSAR
              </div>
              <div className="font-[family-name:var(--font-ad)] text-sm font-bold text-[#1E1616]">
                MASALA COLD BREW
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clean title & brand only — zero AI/Figma source badges! */}
      <div className="px-1">
        <p className="font-[family-name:var(--font-puff)] text-base font-bold text-[#1E1616] leading-tight">
          {item.title}
        </p>
        <p className="font-[family-name:var(--font-scribble)] text-sm text-[#1E1616]/75">
          {item.brand} · {item.subtitle}
        </p>
      </div>
    </article>
  );
}

export function EditorialCard({ item }) {
  const isWide = item.id === 'mandar' || item.id === 'kashi-silk';

  return (
    <article
      className="editorial-card flex flex-col items-start gap-2.5"
      style={{ '--card-tilt': `${item.tilt}deg` }}
    >
      <div
        className={`gallery-print relative overflow-hidden w-full bg-[#15171B] ${
          isWide ? 'aspect-[5/4]' : 'aspect-[4/5]'
        }`}
      >
        {item.kind === 'raster' && (
          <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
        )}

        {item.kind === 'kashi' && (
          <div className="relative w-full h-full">
            <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#B91C1C]/20" />
            <div className="absolute top-4 left-5">
              <div className="font-[family-name:var(--font-shrikhand)] text-2xl text-white leading-none">
                KASHI
              </div>
              <div className="font-[family-name:var(--font-editorial)] text-sm font-bold text-[#E8B88A]">
                Banarasi Silk
              </div>
            </div>
            <div className="absolute top-4 right-5 text-right font-[family-name:var(--font-editorial)] text-[10px] font-bold leading-tight text-white">
              THREE WEAVES
              <br />
              TWO LEGACIES
              <br />
              ONE STORY
            </div>
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
              <div className="font-[family-name:var(--font-editorial)] text-3xl font-bold leading-[0.88] text-white drop-shadow">
                GOLD IN
                <br />
                EVERY WEFT
              </div>
              <svg width="54" height="36" viewBox="0 0 110 72" aria-hidden="true">
                <path
                  d="M55 10C64 28 70 44 55 64C40 44 46 28 55 10Z M32 22C46 34 50 48 45 64C28 54 24 38 32 22Z M78 22C64 34 60 48 65 64C82 54 86 38 78 22Z"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                />
              </svg>
            </div>
          </div>
        )}

        {item.kind === 'gentleman' && (
          <div className="relative w-full h-full bg-[#181818]">
            <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '8px 8px',
              }}
            />
            <div className="designer-selection-box absolute top-[23%] left-[25%] w-[50%] h-[40%] pointer-events-none">
              <span className="selection-handle -top-1 -left-1" />
              <span className="selection-handle -top-1 -right-1" />
              <span className="selection-handle -bottom-1 -left-1" />
              <span className="selection-handle -bottom-1 -right-1" />
            </div>
            <div className="absolute top-3.5 inset-x-0 text-center text-white">
              <div className="font-[family-name:var(--font-ad)] text-[8px] tracking-[0.18em]">
                SEPTEMBER 2026 | VOL. 14
              </div>
              <div className="font-[family-name:var(--font-ad)] font-bold text-3xl leading-none tracking-tight">
                GENTLEMAN
              </div>
              <div className="font-[family-name:var(--font-ad)] text-[9px] text-[#E8B88A]">
                Craft. Identity. Influence.
              </div>
            </div>
            <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-2 text-white">
              <div className="max-w-[46%] text-[8.5px] leading-snug drop-shadow">
                <strong className="block">THE NEW CRAFT</strong>
                Clean proportions meet tailoring.
              </div>
              <div className="max-w-[46%] text-right text-[8.5px] leading-snug drop-shadow">
                <strong className="block">QUIET AUTHORITY</strong>
                Crisp contrast &amp; clean stories.
              </div>
            </div>
          </div>
        )}

        {item.kind === 'phulkari' && (
          <div className="relative w-full h-full bg-[#EAE2D3]">
            <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#EAE2D3]/75 via-transparent to-transparent" />
            <svg
              width="92"
              height="68"
              viewBox="0 0 210 150"
              className="absolute top-3 right-3"
              aria-hidden="true"
            >
              <polygon points="105,12 135,42 105,72 75,42" fill="#D63A3A" stroke="#1E1616" strokeWidth="4" />
              <polygon points="150,44 180,74 150,104 120,74" fill="#F5BD38" stroke="#1E1616" strokeWidth="4" />
              <polygon points="60,44 90,74 60,104 30,74" fill="#5E8883" stroke="#1E1616" strokeWidth="4" />
              <polygon points="105,76 135,106 105,136 75,106" fill="#E8B88A" stroke="#1E1616" strokeWidth="4" />
            </svg>
            <div className="absolute top-4 left-4 font-[family-name:var(--font-editorial)] font-bold text-xs leading-tight text-[#1E1616]">
              Folk Stitch
              <br />
              Timeless stories
              <br />
              Punjab in silk
            </div>
            <div className="absolute inset-x-2 top-[28%] text-center font-[family-name:var(--font-shrikhand)] text-4xl text-[#D63A3A] drop-shadow-[0_2px_0_rgba(255,255,255,0.85)]">
              PHULKARI
            </div>
            <div className="absolute bottom-3.5 left-4 font-[family-name:var(--font-editorial)] font-bold text-[10px] leading-tight text-[#1E1616] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              MORE THAN THREAD
              <br />A HERITAGE THAT LIVES ON
              <span className="block text-[#D63A3A] mt-1">AMRIT SILK · Reimagined</span>
            </div>
          </div>
        )}

        {item.kind === 'cinema' && (
          <div className="relative w-full h-full bg-[#1C1F24]">
            <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
            <div className="absolute top-[22%] left-3.5 w-[82px] h-[32px] rounded-md border-2 border-[#E8B88A] overflow-hidden shadow-md">
              <img src={item.image} alt="" className="w-full h-full object-cover object-[50%_28%] scale-150" />
            </div>
            <div className="absolute top-[34%] right-3.5 w-[84px] h-[32px] rounded-md border-2 border-[#D63A3A] overflow-hidden shadow-md">
              <img src={item.image} alt="" className="w-full h-full object-cover object-[42%_34%] scale-[1.8]" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-[family-name:var(--font-ad)] font-bold text-2xl leading-none">
                THE GOLDEN
              </div>
              <div className="font-[family-name:var(--font-ad)] font-bold text-sm text-[#E8B88A] mt-0.5">
                FRAME TRIBUTE
              </div>
              <p className="font-[family-name:var(--font-body)] text-[10px] text-white/90 mt-1.5 leading-snug">
                Monochrome cinema portraiture — layering stillness, gaze cutouts &amp; archival type.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="px-1">
        <p className="font-[family-name:var(--font-puff)] text-base font-bold text-[#1E1616] leading-tight">
          {item.title}
        </p>
        <p className="font-[family-name:var(--font-scribble)] text-sm text-[#1E1616]/75">
          {item.category}
        </p>
      </div>
    </article>
  );
}

export function ReelAmritsarCard() {
  return (
    <article className="flex flex-col items-center gap-2.5 w-[245px] sm:w-[270px] shrink-0">
      <div className="gallery-print relative w-full aspect-[9/16] rounded-[28px] overflow-hidden text-white">
        <img
          src={ASSETS.rawAmritsar}
          alt="48 Hours in Amritsar Reel Cover"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161212] via-transparent to-black/30" />
        <div className="absolute top-4 left-4">
          <span className="inline-block rounded-full bg-[#D63A3A] px-3 py-1 font-[family-name:var(--font-puff)] text-[10px] font-bold">
            REEL · 48H IN AMRITSAR
          </span>
        </div>
        <div className="absolute inset-x-4 bottom-4">
          <h4 className="font-[family-name:var(--font-goofy)] text-3xl leading-[0.94] text-white">
            GOLDEN HOUR BAZAAR
          </h4>
          <p className="font-[family-name:var(--font-scribble)] text-sm text-[#E8B88A] mt-1">
            Shot &amp; Cut in CapCut
          </p>
          <div className="mt-2.5 rounded-xl bg-[#161212]/90 p-2 flex items-center gap-1.5 relative overflow-hidden">
            <span className="h-3 flex-1 rounded bg-[#D63A3A]" />
            <span className="h-3 flex-[1.4] rounded bg-[#5E8883]" />
            <span className="h-3 flex-1 rounded bg-[#F5BD38]" />
            <span className="playhead-sweep absolute top-0.5 bottom-0.5 w-1 bg-white rounded-full" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ReelDavinciCard() {
  return (
    <article className="flex flex-col items-center gap-2.5 w-[245px] sm:w-[270px] shrink-0">
      <div className="gallery-print relative w-full aspect-[9/16] rounded-[28px] overflow-hidden text-white">
        <img
          src={ASSETS.rawDavinci}
          alt="DaVinci Color Grade Reel Cover"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-black/35" />
        <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#161212]/80 px-2.5 py-1.5 rounded-full">
          <span className="w-4 h-4 rounded-full border-2 border-[#F5BD38] anim-spin inline-block" />
          <span className="w-4 h-4 rounded-full border-2 border-[#D63A3A] anim-spin inline-block" />
          <span className="w-4 h-4 rounded-full border-2 border-[#5E8883] anim-spin inline-block" />
        </div>
        <div className="absolute inset-x-4 bottom-4">
          <h4 className="font-[family-name:var(--font-goofy)] text-3xl leading-[0.94] text-white">
            FLAT LOG TO CINEMA IN 30S
          </h4>
          <p className="font-[family-name:var(--font-scribble)] text-sm text-[#E8B88A] mt-1">
            DaVinci Color Workflow
          </p>
        </div>
      </div>
    </article>
  );
}

export function GnduFestPosterCard() {
  return (
    <article className="flex flex-col items-center gap-2.5 w-[275px] sm:w-[300px] shrink-0">
      <div className="gallery-print relative w-full aspect-[4/5] rounded-[22px] overflow-hidden bg-[#F7F6F2] p-5 flex flex-col justify-between">
        <svg
          viewBox="0 0 540 675"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="430" cy="170" r="135" fill="#D63A3A" fillOpacity="0.16" />
          <circle cx="430" cy="170" r="95" fill="#F5BD38" />
          <path
            d="M40 540 L150 470 L230 505 L360 390 L490 420"
            fill="none"
            stroke="#5E8883"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="360" cy="390" r="16" fill="#D63A3A" stroke="#FFFFFF" strokeWidth="5" />
        </svg>
        <div className="relative z-10">
          <span className="rounded-full bg-[#1E1616] text-[#F5BD38] px-3 py-1 font-[family-name:var(--font-puff)] text-[10px] font-bold">
            GNDU COMMERCE DEPT.
          </span>
        </div>
        <div className="relative z-10 my-auto">
          <div className="font-[family-name:var(--font-scribble)] text-base text-[#D63A3A]">
            AMRITSAR · ARTH-UTSAV
          </div>
          <div className="flex items-baseline justify-between">
            <h4 className="font-[family-name:var(--font-goofy)] text-5xl leading-[0.88] text-[#1E1616]">
              2026!
            </h4>
            <span className="font-[family-name:var(--font-goofy)] text-5xl text-[#D63A3A]">₹</span>
          </div>
        </div>
        <div className="relative z-10">
          <p className="font-[family-name:var(--font-body)] text-xs font-semibold text-[#1E1616]">
            Brand Pitches • Reel Wars • Stock Sim
          </p>
        </div>
      </div>
    </article>
  );
}

export function IgCarouselDeck() {
  const slides = [
    {
      bg: '#F7F6F2',
      fg: '#1E1616',
      bodyFg: '#1E1616',
      accent: '#D63A3A',
      pillFg: '#FFFFFF',
      tilt: '-rotate-2',
      num: '01 / 03',
      title: '5 HOOKS TO STOP THE SCROLL',
      body: 'Blending punchy editorial visuals with sharp captions across Instagram feeds.',
      cta: 'SWIPE →',
    },
    {
      bg: '#15171B',
      fg: '#FFFFFF',
      bodyFg: '#E5E3DD',
      accent: '#F5BD38',
      pillFg: '#15171B',
      tilt: 'rotate-1',
      num: '02 / 03',
      title: 'CONTRAST & RHYTHM FIRST!',
      body: 'Motion, hierarchy, and visual hooks double save rates on educational feeds.',
      cta: 'RULE #02',
    },
    {
      bg: '#5E8883',
      fg: '#FFFFFF',
      bodyFg: '#F7F6F2',
      accent: '#F5BD38',
      pillFg: '#15171B',
      tilt: '-rotate-1',
      num: '03 / 03',
      title: 'CONCEPT → SHOOT → POST!',
      body: 'End-to-end production for brands & campus campaigns.',
      cta: 'SAVE POST',
    },
  ];

  return (
    <div className="relative py-4">
      <p className="font-[family-name:var(--font-scribble)] text-xl text-[#D63A3A] text-center mb-6">
        Instagram Carousel Series — Visual Storytelling
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-center max-w-5xl mx-auto">
        {slides.map((sl) => (
          <article
            key={sl.num}
            className={`gallery-print ${sl.tilt} aspect-[4/5] p-7 flex flex-col justify-between`}
            style={{ backgroundColor: sl.bg, color: sl.fg }}
          >
            <div>
              <div className="font-[family-name:var(--font-scribble)] text-base" style={{ color: sl.accent }}>
                {sl.num}
              </div>
              <h4 className="font-[family-name:var(--font-goofy)] text-3xl leading-[0.98] mt-3">
                {sl.title}
              </h4>
              <p className="font-[family-name:var(--font-body)] text-sm mt-3 leading-relaxed" style={{ color: sl.bodyFg }}>
                {sl.body}
              </p>
            </div>
            <span
              className="mt-4 self-start rounded-full px-4 py-1.5 font-[family-name:var(--font-puff)] text-xs font-bold"
              style={{ backgroundColor: sl.accent, color: sl.pillFg }}
            >
              {sl.cta}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
