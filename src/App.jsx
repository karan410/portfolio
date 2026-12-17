import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Download,
  Frame,
  Hand,
  Mail,
  MousePointer,
  Pause,
  PenTool,
  Phone,
  Play,
  Square,
  Type,
} from 'lucide-react';
import {
  AD_CREATIVES,
  ALL_SKILLS,
  ASSETS,
  CHAPTERS,
  EDITORIAL_PIECES,
  PROFILE,
  TIMELINE_FLOOR_ASCENDING,
  TOOLS_I_KNOW,
  WHAT_I_CAN_DO,
} from './data/portfolioData';
import {
  CanvaIconBadge,
  DanglingSpider,
  DoodleBurst,
  DoodleLoopArrow,
  DoodleWavyUnderline,
  StickerBcom,
  StickerCaIntern,
  StickerGndu,
  StickerHire,
  StickerReels,
  StickyNote2026,
} from './components/CartoonStickers';
import {
  AdCreativeCard,
  EditorialCard,
  GnduFestPosterCard,
  IgCarouselDeck,
  ReelAmritsarCard,
  ReelDavinciCard,
} from './components/FigmaCards';
import { PreloaderCurtain } from './components/PreloaderCurtain';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const toolsPinRef = useRef(null);
  const toolsTrackRef = useRef(null);
  const journeyPinRef = useRef(null);
  const journeyShaftRef = useRef(null);
  const adsPinRef = useRef(null);
  const adsTrackRef = useRef(null);
  const adsBarRef = useRef(null);
  const socTopRef = useRef(null);
  const socBotRef = useRef(null);
  const lenisRef = useRef(null);
  const progressBarRef = useRef(null);

  const [introDone, setIntroDone] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0]);
  const [copiedField, setCopiedField] = useState('');
  const [supportsScrollTimeline, setSupportsScrollTimeline] = useState(true);

  useEffect(() => {
    document.body.classList.toggle('motion-paused', motionPaused);
  }, [motionPaused]);

  useEffect(() => {
    const supported =
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline', 'scroll()') &&
      CSS.supports('animation-range', '0% 100%');
    setSupportsScrollTimeline(supported);
    if (supported) return;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0 || !progressBarRef.current) return;
      const pct = Math.min(1, Math.max(0, window.scrollY / scrollable));
      progressBarRef.current.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    let tickerFn = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        touchMultiplier: 1.3,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const updateActiveChapter = () => {
      const probeY = window.innerHeight * 0.42;
      for (const chap of CHAPTERS) {
        const el = document.getElementById(chap.id);
        if (!el) continue;
        const container = el.closest('.pin-spacer') || el;
        const rect = container.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setActiveChapter((prev) => (prev.id === chap.id ? prev : chap));
          break;
        }
      }
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        // 1. Hero subtle parallax peel
        gsap.fromTo(
          '.hero-peel-content',
          { y: 0, scale: 1, opacity: 1 },
          {
            y: -60,
            scale: 0.94,
            opacity: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // 2. Stage 2 (#tools): SIDEWAYS LEFT-TO-RIGHT conveyor
        const toolsPin = toolsPinRef.current;
        const toolsTrack = toolsTrackRef.current;
        if (toolsPin && toolsTrack) {
          const getToolsDist = () => Math.max(0, toolsTrack.scrollWidth - window.innerWidth);
          gsap.fromTo(
            toolsTrack,
            { x: () => -getToolsDist() },
            {
              x: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: toolsPin,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                end: () => `+=${Math.max(1200, getToolsDist() * 1.05)}`,
              },
            }
          );
        }

        // 3. Stage 3 (#journey): UPWARDS CLIMB
        const jPin = journeyPinRef.current;
        const jShaft = journeyShaftRef.current;
        if (jPin && jShaft) {
          const getClimbDist = () => Math.max(0, jShaft.scrollHeight - window.innerHeight);
          gsap.fromTo(
            jShaft,
            { y: () => -getClimbDist() },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: jPin,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                end: () => `+=${Math.max(1600, getClimbDist() * 1.15)}`,
              },
            }
          );
        }

        // 4. Stage 4 (#ads): SIDEWAYS RIGHT-TO-LEFT gallery (about.senbuzy.com Works flow)
        const adsPin = adsPinRef.current;
        const adsTrack = adsTrackRef.current;
        if (adsPin && adsTrack) {
          const getAdsDist = () => Math.max(0, adsTrack.scrollWidth - window.innerWidth + 80);
          gsap.to(adsTrack, {
            x: () => -getAdsDist(),
            ease: 'none',
            scrollTrigger: {
              trigger: adsPin,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              end: () => `+=${Math.max(1500, getAdsDist() * 1.1)}`,
              onUpdate: (self) => {
                if (adsBarRef.current) {
                  adsBarRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });
        }

        // 5. Stage 5 (#editorials): DIAGONAL & RANDOM VECTOR POP-INS
        const editorialCards = gsap.utils.toArray('.editorial-card');
        const vectors = [
          { x: -130, y: 110, rotation: -12 },
          { x: 130, y: -70, rotation: 11 },
          { x: -60, y: -110, rotation: -9 },
          { x: 140, y: 95, rotation: 13 },
          { x: -120, y: 65, rotation: -8 },
          { x: 90, y: -95, rotation: 10 },
          { x: 0, y: 140, rotation: -7 },
          { x: 120, y: 110, rotation: 9 },
        ];
        editorialCards.forEach((card, idx) => {
          const v = vectors[idx % vectors.length];
          gsap.fromTo(
            card,
            { x: v.x, y: v.y, rotation: v.rotation, scale: 0.8, opacity: 0.2 },
            {
              x: 0,
              y: 0,
              rotation: EDITORIAL_PIECES[idx]?.tilt ?? 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                end: 'top 55%',
                scrub: 0.75,
              },
            }
          );
        });

        // 6. Stage 6 (#social): DUAL OPPOSING CROSS-DRIFT
        if (socTopRef.current) {
          gsap.fromTo(
            socTopRef.current,
            { x: 75 },
            {
              x: -65,
              ease: 'none',
              scrollTrigger: {
                trigger: '#social',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
        if (socBotRef.current) {
          gsap.fromTo(
            socBotRef.current,
            { x: -75 },
            {
              x: 65,
              ease: 'none',
              scrollTrigger: {
                trigger: '#social',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }

        // 7. Finale mascot bounce-in
        gsap.from('.finale-mascot', {
          x: 100,
          y: 36,
          rotation: 10,
          opacity: 0,
          duration: 0.85,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '#finale',
            start: 'top 78%',
          },
        });
      });

      setTimeout(() => {
        ScrollTrigger.refresh();
        updateActiveChapter();
      }, 350);
    }, rootRef);

    window.addEventListener('scroll', updateActiveChapter, { passive: true });
    updateActiveChapter();

    return () => {
      window.removeEventListener('scroll', updateActiveChapter);
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const chap = CHAPTERS.find((c) => c.id === id);
    if (chap) setActiveChapter(chap);
    const target = el.closest('.pin-spacer') || el;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  const renderDirectionIcon = (arrow) => {
    if (arrow === '→') return <ArrowRight className="w-3.5 h-3.5 shrink-0" />;
    if (arrow === '←') return <ArrowLeft className="w-3.5 h-3.5 shrink-0" />;
    if (arrow === '↑') return <ArrowUp className="w-3.5 h-3.5 shrink-0" />;
    return <ArrowDown className="w-3.5 h-3.5 shrink-0" />;
  };

  const calDays = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#F7F6F2] text-[#1E1616]">
      {/* Global Risograph Texture Overlay inspired by about.senbuzy.com */}
      <div className="riso-overlay" aria-hidden="true" />

      {/* Hairline Progress Bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className={`scroll-progress-bar ${supportsScrollTimeline ? 'native-timeline' : ''}`}
      />

      {/* Organic Opening Preloader */}
      <PreloaderCurtain onDone={() => setIntroDone(true)} />

      {/* Minimal Floating Top Bar */}
      <header className="fixed top-3.5 inset-x-4 sm:inset-x-7 z-[105] flex flex-nowrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="whitespace-nowrap shrink-0 font-[family-name:var(--font-scribble)] text-base sm:text-2xl text-[#1E1616] hover:text-[#D63A3A] transition-colors cursor-pointer bg-white/80 backdrop-blur-md px-3 sm:px-3.5 py-1 rounded-full shadow-sm"
          >
            <span className="sm:hidden">Karan</span>
            <span className="hidden sm:inline">Karan Kumar</span>
          </button>

          <div
            className="inline-flex items-center gap-1 rounded-full bg-[#FCE76C]/95 text-[#1E1616] px-2.5 sm:px-3 py-1 font-[family-name:var(--font-puff)] text-[11px] sm:text-xs font-bold shadow-sm max-w-[130px] sm:max-w-none truncate"
            aria-live="polite"
          >
            {renderDirectionIcon(activeChapter.arrow)}
            <span className="truncate">{activeChapter.label}</span>
          </div>
        </div>

        {/* Desktop Chapter Jump Strip */}
        <nav
          aria-label="Portfolio chapters"
          className="pointer-events-auto hidden xl:flex items-center gap-1 rounded-full bg-white/80 backdrop-blur-md px-3 py-1 shadow-sm"
        >
          {CHAPTERS.map((chap) => {
            const active = activeChapter.id === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => scrollToSection(chap.id)}
                className={`rounded-full px-3 py-1 font-[family-name:var(--font-puff)] text-xs font-semibold transition-colors cursor-pointer ${
                  active ? 'bg-[#D63A3A] text-white' : 'text-[#1E1616]/80 hover:text-[#D63A3A]'
                }`}
              >
                {chap.arrow} {chap.label}
              </button>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMotionPaused((p) => !p)}
            aria-label={motionPaused ? 'Play ambient motion' : 'Pause ambient motion'}
            className="soft-pill bg-white/85 text-[#1E1616] px-2.5 sm:px-3.5 py-1.5 text-xs"
            title={motionPaused ? 'Play ambient motion' : 'Pause ambient motion'}
          >
            {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{motionPaused ? 'Play' : 'Calm'}</span>
          </button>

          <a
            href="/Karan-Kumar-Resume.docx"
            download="Karan-Kumar-Resume.docx"
            className="soft-pill bg-[#D63A3A] text-white px-3.5 py-1.5 text-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="sm:hidden">CV</span>
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </header>

      <main>
        {/* ================================================================
            STAGE 1: DRAMATIC COLLAGE HERO COVER (Ref 1 + Ref 2 + Senbuzy)
           ================================================================ */}
        <section
          id="hero"
          className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-24 pb-24 px-5 sm:px-10 bg-[#F7F6F2]"
        >
          {/* Subtle Senbuzy-inspired corner registration marks */}
          <div className="pointer-events-none hidden sm:flex justify-between absolute top-20 inset-x-8 text-xs font-[family-name:var(--font-body)] text-[#1E1616]/55">
            <span>+ Creative &amp; Content / Design · Video</span>
            <span>Portfolio — 2026 +</span>
          </div>

          {/* Floating depth-blurred 3D-feel icons (Ref 1 & Ref 2 signature!) */}
          <div className="pointer-events-none hidden lg:block absolute top-28 right-[10%] z-20 w-20 opacity-90 blur-[0.8px] rotate-12 anim-float">
            <img src={ASSETS.toolCapcut} alt="" className="w-full h-auto drop-shadow-xl" />
          </div>
          <div className="pointer-events-none hidden lg:block absolute bottom-32 left-[7%] z-20 w-20 opacity-85 blur-[1px] -rotate-12 anim-float-slow">
            <img src={ASSETS.toolFigma} alt="" className="w-full h-auto drop-shadow-xl" />
          </div>

          <div className="hero-peel-content relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-8">
            {/* Left Creative Typography + Sticky Note + iMessage */}
            <div
              className={`relative flex flex-col items-start transition-transform duration-700 ${
                introDone ? 'translate-y-0 scale-100' : 'translate-y-6 scale-95'
              }`}
              style={{ transitionTimingFunction: 'var(--spring-ease)' }}
            >
              {/* Pink tape label + Creative headline inspired by Ref 1 */}
              <div className="inline-block bg-[#F4257B] text-white px-3 py-0.5 font-[family-name:var(--font-scribble)] text-sm sm:text-base -rotate-2 mb-1">
                HAVE A CREATIVE MIND
              </div>

              <div className="relative">
                <h1 className="heading-melty select-none">
                  <span className="block text-[clamp(4.8rem,11.5vw,9.6rem)] text-[#D63A3A] sticker-white-rim -rotate-2">
                    PORT
                  </span>
                  <span className="block text-[clamp(4.8rem,11.5vw,9.6rem)] text-[#1E1616] sticker-white-rim -mt-6 sm:-mt-10 ml-6 sm:ml-14 rotate-1">
                    FOLIO
                  </span>
                </h1>

                {/* Dangling Spider hanging cleanly off outer edge of FOLIO! */}
                <div className="hidden sm:block absolute -bottom-2 -right-12 z-20">
                  <DanglingSpider />
                </div>

                {/* Yellow Sticky Note 2026 with red pushpin like Ref 1! */}
                <div className="hidden sm:block absolute -top-6 -right-14 rotate-6 z-20">
                  <StickyNote2026 label="2026" sub="Amritsar" />
                </div>
              </div>

              <p className="prose-body text-base sm:text-xl font-medium text-[#1E1616] max-w-lg mt-5">
                <strong>Karan Kumar</strong> — {PROFILE.role}. Turning raw concepts into reels, ad campaigns, and
                editorial visuals.
              </p>

              {/* iMessage Blue Speech Bubble + Contact Pills (Ref 2!) */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="imessage-blue px-4 py-2 font-[family-name:var(--font-body)] text-sm font-medium">
                  Scroll down — it moves sideways &amp; UP!
                </div>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="soft-pill bg-[#FCE76C] text-[#1E1616] px-4 py-2 text-xs sm:text-sm"
                >
                  <Phone className="w-4 h-4" />
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            {/* Right Subject Cutout inside Blue Designer Selection Box + Corner Handles (Ref 2!) */}
            <div
              className={`relative flex items-center justify-center min-h-[370px] sm:min-h-[480px] transition-transform duration-700 ${
                introDone ? 'scale-100 translate-y-0' : 'scale-90 translate-y-6'
              }`}
              style={{ transitionTimingFunction: 'var(--spring-ease)' }}
            >
              <div className="relative designer-selection-box px-4 pt-3 pb-0">
                <span className="selection-handle -top-1.5 -left-1.5" />
                <span className="selection-handle -top-1.5 -right-1.5" />
                <span className="selection-handle -bottom-1.5 -left-1.5" />
                <span className="selection-handle -bottom-1.5 -right-1.5" />
                <span className="absolute -top-6 left-0 text-[11px] font-[family-name:var(--font-ad)] font-medium text-[#2B82F6]">
                  karan_cutout.png · 717 × 1076
                </span>

                <img
                  src={ASSETS.karanHero}
                  alt="Illustrated portrait of Karan Kumar"
                  fetchPriority="high"
                  className="relative z-10 w-[250px] sm:w-[320px] lg:w-[355px] h-auto object-contain drop-shadow-[0_24px_32px_rgba(21,23,27,0.22)]"
                />
              </div>

              {/* Orbiting Stickers */}
              <div className="absolute -top-2 left-0 sm:left-2 z-20 w-28 sm:w-32 -rotate-12 anim-float">
                <StickerBcom />
              </div>
              <div className="hidden sm:block absolute bottom-10 -left-6 z-20 w-36 rotate-6 anim-float-slow">
                <StickerReels />
              </div>
              <div className="absolute bottom-2 right-0 z-20 w-36 -rotate-3 anim-float">
                <StickerGndu />
              </div>
            </div>
          </div>

          {/* Floating macOS-Style Creative Dock at Bottom of Hero (Ref 3!) */}
          <div className="macos-dock absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 py-2.5 flex items-center gap-3 sm:gap-4">
            <div className="w-9 h-9 sm:w-10 sm:h-10 sticker-pop">
              <CanvaIconBadge size={40} />
            </div>
            <img src={ASSETS.toolFigma} alt="Figma" className="w-9 h-9 sm:w-10 sm:h-10 sticker-pop" />
            <img src={ASSETS.toolCapcut} alt="CapCut" className="w-9 h-9 sm:w-10 sm:h-10 sticker-pop" />
            <img src={ASSETS.toolDavinci} alt="DaVinci Resolve" className="w-9 h-9 sm:w-10 sm:h-10 sticker-pop" />
            <span className="w-px h-7 bg-[#1E1616]/20 mx-0.5" />
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="rounded-xl bg-[#D63A3A] text-white px-3 py-1.5 font-[family-name:var(--font-puff)] text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-[#1E1616] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* ================================================================
            STAGE 1B: ALL ABOUT ME — iOS CALENDAR & IMESSAGE COLLAGE (Ref 2 & 3)
           ================================================================ */}
        <section id="about" className="relative pt-24 pb-24 px-5 sm:px-10 overflow-hidden bg-[#EFEDE8]">
          {/* Faint Editorial Calendar Backdrop matching Ref 2 & Ref 3 */}
          <div className="pointer-events-none absolute inset-x-0 top-10 max-w-6xl mx-auto px-6 opacity-[0.14] select-none">
            <div className="flex items-center justify-between text-[#D63A3A] font-bold text-lg mb-2">
              <span>&lt; 2026</span>
              <span>GNDU · AMRITSAR</span>
            </div>
            <div className="font-[family-name:var(--font-ad)] font-bold text-5xl sm:text-7xl text-[#1E1616] mb-4">
              B.Com Creative
            </div>
            <div className="grid grid-cols-7 gap-4 text-xl sm:text-2xl font-semibold text-[#1E1616]">
              {calDays.map((d) => (
                <div key={d} className="py-2 border-t border-[#1E1616]/30">
                  {d}
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <span className="font-[family-name:var(--font-scribble)] text-2xl text-[#D63A3A]">
                All About Me
              </span>
              <span className="font-[family-name:var(--font-curvy)] text-2xl sm:text-3xl text-[#1E1616]">
                Karan Kumar · Creative &amp; Commerce
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-10">
              {/* Left iMessage Conversation & Tagline */}
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-2">
                  <DoodleBurst className="w-11 h-11 shrink-0 -mt-2" />
                  <div className="imessage-blue p-6 sm:p-7 max-w-xl">
                    <p className="prose-body text-base sm:text-lg font-medium">{PROFILE.portfolioBio}</p>
                  </div>
                </div>

                <div className="imessage-gray p-6 sm:p-7 max-w-xl self-end">
                  <p className="prose-body text-sm sm:text-base text-[#1E1616]">{PROFILE.resumeSummary}</p>
                </div>

                <blockquote className="pl-2 pt-2">
                  <p className="font-[family-name:var(--font-curvy)] text-xl sm:text-3xl text-[#D63A3A] leading-tight">
                    &ldquo;{PROFILE.quote}&rdquo;
                  </p>
                  <DoodleWavyUnderline className="w-56 mt-2" />
                </blockquote>
              </div>

              {/* Right Halftone Cutout + Blue Designer Selection Box + iOS Focus Card */}
              <div className="relative flex flex-col items-center justify-center pb-8">
                {/* iOS Do Not Disturb / Focus Notification Widget inspired by Ref 3! */}
                <div className="mb-4 self-end rounded-2xl bg-[#1C1F26]/90 text-white px-4 py-2.5 shadow-xl flex items-center gap-3 backdrop-blur-md">
                  <span className="w-7 h-7 rounded-full bg-[#5E8883] flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  <div>
                    <div className="text-[11px] font-bold tracking-wide uppercase text-[#E8B88A]">
                      Creative Mode Activated
                    </div>
                    <div className="text-xs text-white/80">Open for internships &amp; collabs</div>
                  </div>
                </div>

                <div className="relative designer-selection-box p-3 bg-white/40 backdrop-blur-xs">
                  <span className="selection-handle -top-1.5 -left-1.5" />
                  <span className="selection-handle -top-1.5 -right-1.5" />
                  <span className="selection-handle -bottom-1.5 -left-1.5" />
                  <span className="selection-handle -bottom-1.5 -right-1.5" />
                  <img
                    src={ASSETS.karanHalftone}
                    alt="Karan Kumar halftone sunglasses portrait"
                    loading="lazy"
                    className="w-64 sm:w-80 h-auto object-contain"
                  />
                </div>

                <DoodleLoopArrow className="w-16 h-16 absolute -right-2 top-1/2 z-20 anim-float pointer-events-none" />
                <div className="absolute -bottom-6 left-4 sm:left-6 z-30 w-32 -rotate-6">
                  <StickerCaIntern />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            STAGE 2: TOOLS & CAPABILITIES (→ L→R CONVEYOR + OPPOSITE HANDS!)
           ================================================================ */}
        <section
          id="tools"
          ref={toolsPinRef}
          className="relative md:h-screen w-full overflow-hidden bg-[#F7F6F2]"
        >
          <div className="md:absolute top-18 inset-x-8 z-20 flex items-center justify-between pt-20 md:pt-0 px-4 md:px-0">
            <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-scribble)] text-lg sm:text-xl text-[#D63A3A]">
              <ArrowRight className="w-5 h-5" />
              gliding left → right
            </span>
          </div>

          <div
            ref={toolsTrackRef}
            className="flex flex-col-reverse md:flex-row w-full md:w-max md:h-full items-stretch"
          >
            {/* PANEL B (Slides in 2nd from Left) — CREATIVE TOOLKIT (ALL 10 RESUME SKILLS) */}
            <div className="w-full md:w-screen md:h-screen shrink-0 flex items-center justify-center px-5 sm:px-12 py-16 bg-[#EAE6DF]">
              <div className="max-w-5xl w-full text-center">
                <span className="font-[family-name:var(--font-scribble)] text-2xl text-[#5E8883] block mb-1">
                  all 10 skills on deck
                </span>
                <h2 className="heading-melty text-5xl sm:text-7xl text-[#1E1616] mb-8">
                  CREATIVE <span className="text-[#D63A3A]">TOOLKIT</span>
                </h2>

                <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
                  {ALL_SKILLS.map((sk, idx) => (
                    <div
                      key={sk.label}
                      className={`sticker-pop rounded-full px-5 py-3 bg-white shadow-[0_10px_22px_rgba(21,23,27,0.09)] flex items-center gap-2.5 ${
                        idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: sk.color }}
                      />
                      <span className="font-[family-name:var(--font-body)] font-semibold text-sm sm:text-base text-[#1E1616]">
                        {sk.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PANEL A (Visible 1st) — TWIN OPPOSITE HANDS ANCHORED FLUSH AT BOTTOM EDGE */}
            <div className="w-full md:w-screen md:h-screen shrink-0 grid grid-cols-1 md:grid-cols-2 bg-[#F7F6F2] pt-24 md:pt-20 pb-0">
              {/* LEFT HALF: TOOLS I KNOW + LEFT HAND (-scale-x-100, flush bottom-0) */}
              <div className="relative flex flex-col items-center justify-between px-5 sm:px-8 pt-4 pb-0 md:border-r md:border-[#1E1616]/15 overflow-hidden bg-[#F7F6F2]">
                <div className="text-center z-10">
                  <h2 className="heading-melty text-5xl lg:text-6xl text-[#D63A3A] sticker-white-rim leading-[0.88]">
                    TOOLS <span className="text-[#1E1616]">I KNOW</span>
                  </h2>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-[#15171B] text-white/85 px-3.5 py-1.5 shadow-md">
                    <MousePointer className="w-3.5 h-3.5 text-[#F5BD38]" />
                    <Frame className="w-3.5 h-3.5" />
                    <Square className="w-3.5 h-3.5" />
                    <PenTool className="w-3.5 h-3.5" />
                    <Type className="w-3.5 h-3.5 text-[#F4257B]" />
                    <Hand className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Floating Tool Icons right above the cupped palm */}
                <div className="relative flex flex-col items-center justify-end mt-auto w-full">
                  <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 z-10 -mb-5 max-w-sm">
                    {TOOLS_I_KNOW.map((tool, i) => (
                      <div
                        key={tool.id}
                        className={`flex flex-col items-center gap-1 ${
                          i % 2 === 0 ? 'anim-float -rotate-6' : 'anim-float-slow rotate-6'
                        }`}
                      >
                        {tool.type === 'canva-svg' ? (
                          <CanvaIconBadge size={64} />
                        ) : (
                          <img
                            src={tool.icon}
                            alt={tool.name}
                            loading="lazy"
                            className="w-16 h-16 object-contain drop-shadow-[0_12px_16px_rgba(21,23,27,0.2)]"
                          />
                        )}
                        <span className="font-[family-name:var(--font-scribble)] text-xs sm:text-sm text-[#1E1616]">
                          {tool.name}
                        </span>
                      </div>
                    ))}
                  </div>
                  <img
                    src={ASSETS.handLeft}
                    alt="Left open hand cradling design tools"
                    loading="lazy"
                    className="h-[240px] sm:h-[290px] md:h-[36vh] max-h-[340px] w-auto object-contain object-bottom -scale-x-100 block drop-shadow-[0_-4px_20px_rgba(21,23,27,0.12)]"
                  />
                </div>
              </div>

              {/* RIGHT HALF: WHAT I CAN DO + RIGHT HAND (normal scaleX(1), flush bottom-0, OPPOSITE direction!) */}
              <div className="relative flex flex-col items-center justify-between px-5 sm:px-8 pt-8 md:pt-4 pb-0 overflow-hidden bg-[#EFEDE8]">
                <div className="text-center z-10">
                  <h2 className="heading-melty text-5xl lg:text-6xl text-[#1E1616] sticker-white-rim leading-[0.88]">
                    WHAT <span className="text-[#D63A3A]">I CAN DO</span>
                  </h2>
                  <DoodleWavyUnderline className="w-44 mx-auto mt-1" />
                </div>

                {/* Capabilities hovering directly above the opposite-facing open palm */}
                <div className="relative flex flex-col items-center justify-end mt-auto w-full">
                  <ul className="z-10 -mb-4 flex flex-col items-center gap-1.5 list-none p-0 m-0 text-center max-w-md">
                    {WHAT_I_CAN_DO.map((cap, idx) => (
                      <li
                        key={cap.title}
                        className="flex flex-wrap items-baseline justify-center gap-2"
                        style={{ transform: `translateX(${(idx % 2 === 0 ? -1 : 1) * 10}px)` }}
                      >
                        <span className="font-[family-name:var(--font-goofy)] text-xl sm:text-2xl text-[#1E1616]">
                          <span className="text-[#D63A3A] mr-1.5">—</span>
                          {cap.title}
                        </span>
                        <span className="font-[family-name:var(--font-scribble)] text-xs sm:text-sm text-[#5E8883]">
                          {cap.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <img
                    src={ASSETS.handRight}
                    alt="Right open hand facing opposite left hand"
                    loading="lazy"
                    className="h-[240px] sm:h-[290px] md:h-[36vh] max-h-[340px] w-auto object-contain object-bottom block drop-shadow-[0_-4px_20px_rgba(21,23,27,0.12)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            STAGE 3: EXPERIENCE & EDUCATION (↑ CLIMBING UPWARDS — SENBUZY DARK STAGE!)
           ================================================================ */}
        <section
          id="journey"
          ref={journeyPinRef}
          className="relative md:h-screen w-full overflow-hidden bg-[#15171B] text-[#F7F6F2]"
        >
          <div className="md:absolute top-18 inset-x-8 z-20 flex flex-wrap items-center justify-between gap-2 pt-20 md:pt-0 px-4 md:px-0">
            <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-scribble)] text-lg sm:text-xl text-[#E8B88A]">
              <ArrowUp className="w-5 h-5" />
              climbing upwards ↑
            </span>
            <span className="font-[family-name:var(--font-scribble)] text-base sm:text-lg text-[#E8B88A]/80">
              B.Com &apos;23 → Freelance Creator
            </span>
          </div>

          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-[#E8B88A]/30 -translate-x-1/2 pointer-events-none"
            aria-hidden="true"
          />

          <div
            ref={journeyShaftRef}
            className="flex flex-col-reverse md:flex-col w-full max-w-5xl mx-auto px-5 sm:px-10 pt-10 md:pt-28 pb-16 gap-8"
          >
            {[...TIMELINE_FLOOR_ASCENDING].reverse().map((item, idx) => (
              <article key={item.id} className="md:min-h-[76vh] flex items-center justify-center py-6">
                <div className="w-full grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
                  <div className={`${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#E8B88A] inline-block shadow-[0_0_16px_#E8B88A]" />
                      <span className="font-[family-name:var(--font-scribble)] text-lg text-[#E8B88A]">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="heading-curvy text-4xl sm:text-6xl text-[#F7F6F2]">{item.title}</h3>
                    <p className="font-[family-name:var(--font-puff)] text-lg sm:text-xl font-bold text-[#E8B88A] mt-1">
                      {item.org}
                    </p>

                    <ul className="mt-5 space-y-2.5 list-none p-0 m-0">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 prose-body text-sm sm:text-base text-[#E5E3DD]">
                          <span className="mt-2 w-2 h-2 rounded-full bg-[#D63A3A] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`flex flex-col items-center justify-center ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                    {item.stickerKind === 'bcom' && <StickerBcom className="w-40" />}
                    {item.stickerKind === 'ca' && <StickerCaIntern className="w-40" />}
                    {item.stickerKind === 'gndu' && <StickerGndu className="w-44" />}
                    {item.stickerKind === 'reels' && <StickerReels className="w-44" />}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================
            STAGE 4: AD CREATIVES (← R→L GALLERY — CLEAN UNDEFORMED PRINTS!)
           ================================================================ */}
        <section
          id="ads"
          ref={adsPinRef}
          className="relative md:h-screen w-full overflow-hidden bg-[#EFEDE8] flex flex-col justify-center pt-20 pb-14 md:py-0"
        >
          <div
            ref={adsTrackRef}
            className="relative z-10 flex flex-nowrap md:flex-row overflow-x-auto md:overflow-visible gap-8 sm:gap-10 items-center px-6 sm:px-14 py-6"
          >
            <div className="w-[270px] sm:w-[340px] shrink-0">
              <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-scribble)] text-lg text-[#D63A3A] mb-2">
                <ArrowLeft className="w-4 h-4" />
                sweeping right → left
              </span>
              <h2 className="heading-melty text-6xl sm:text-7xl text-[#D63A3A] sticker-white-rim">
                DESI
                <span className="font-[family-name:var(--font-scribble)] text-[#1E1616] text-7xl inline-block -mx-1 -rotate-6">
                  G
                </span>
                NS
              </h2>
              <h3 className="heading-curvy text-2xl sm:text-3xl text-[#1E1616] mt-1">AD CREATIVES</h3>
              <p className="prose-body text-sm sm:text-base text-[#1E1616]/80 mt-3">
                Fashion, lifestyle &amp; D2C campaign visuals by Karan Kumar.
              </p>
            </div>

            {AD_CREATIVES.map((item) => (
              <AdCreativeCard key={item.id} item={item} />
            ))}
          </div>

          <div className="hidden md:flex items-center justify-center gap-4 px-8 mt-4 relative z-20">
            <div className="w-64 h-1.5 rounded-full bg-[#1E1616]/15 overflow-hidden">
              <div
                ref={adsBarRef}
                className="h-full w-full bg-[#D63A3A] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-[family-name:var(--font-scribble)] text-base text-[#1E1616]/75">
              keep scrolling
            </span>
          </div>
        </section>

        {/* ================================================================
            STAGE 5: EDITORIALS & POSTERS (↗ DIAGONAL POP — CLEAN 4:5 / 5:4)
           ================================================================ */}
        <section id="editorials" className="relative pt-24 pb-24 px-5 sm:px-10 overflow-hidden bg-[#F7F6F2]">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-[family-name:var(--font-scribble)] text-xl text-[#D63A3A] block mb-1">
                  ↗ diagonal scroll reveal
                </span>
                <h2 className="heading-melty text-6xl sm:text-8xl">
                  <span className="text-[#D63A3A] sticker-white-rim">EDIT</span>{' '}
                  <span className="text-[#1E1616] sticker-white-rim">ORIALS</span>
                </h2>
              </div>
              <p className="font-[family-name:var(--font-scribble)] max-w-sm text-xl text-[#1E1616]/80">
                Magazine covers, cultural heritage drops &amp; cinema posters.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
              {EDITORIAL_PIECES.map((item) => (
                <EditorialCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            STAGE 6: SOCIAL, REELS & GNDU (⇄ CROSS-DRIFT + NATURAL RATIOS)
           ================================================================ */}
        <section id="social" className="relative pt-24 pb-24 px-5 sm:px-10 overflow-hidden bg-[#EFEDE8]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-[family-name:var(--font-scribble)] text-xl text-[#5E8883] block mb-1">
                  ⇄ reels, shorts &amp; campus work
                </span>
                <h2 className="heading-melty text-5xl sm:text-7xl text-[#1E1616]">
                  REELS, CAROUSELS &amp; <span className="text-[#D63A3A]">GNDU</span>
                </h2>
              </div>
              <p className="font-[family-name:var(--font-scribble)] text-xl text-[#D63A3A]">
                short-form video &amp; social campaigns
              </p>
            </div>

            <div ref={socTopRef} className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-8 mb-14">
              <ReelAmritsarCard />
              <ReelDavinciCard />
              <GnduFestPosterCard />
              <div className="hidden xl:flex flex-col gap-6 items-center">
                <StickerReels className="w-40" />
                <StickerGndu className="w-40" />
              </div>
            </div>

            <div ref={socBotRef}>
              <IgCarouselDeck />
            </div>
          </div>
        </section>

        {/* ================================================================
            STAGE 7: OPEN FINALE — DEAD END / BYE BYE + MACOS DOCK
           ================================================================ */}
        <section id="finale" className="relative pt-24 pb-20 px-5 sm:px-10 overflow-hidden bg-[#F7F6F2]">
          <div className="max-w-5xl mx-auto relative">
            <div className="text-center">
              <h2 className="heading-melty text-7xl sm:text-9xl leading-[0.86]">
                <span className="block text-[#D63A3A] sticker-white-rim -rotate-2">DEAD</span>
                <span className="block text-[#1E1616] sticker-white-rim rotate-1">END</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
              <div>
                <p className="prose-body text-base sm:text-xl font-medium text-[#1E1616] leading-relaxed">
                  <span className="text-[#D63A3A] font-bold">THANK YOU</span> FOR TAKING THE TIME TO EXPLORE MY WORK.{' '}
                  {PROFILE.closingNote.replace('THANK YOU FOR TAKING THE TIME TO EXPLORE MY WORK. ', '')}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    className="soft-pill bg-[#FCE76C] text-[#1E1616] px-5 py-2.5 text-sm"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedField === 'phone' ? 'Phone Copied!' : PROFILE.phone}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    className="soft-pill bg-[#15171B] text-white px-5 py-2.5 text-sm"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                    <span>{copiedField === 'email' ? 'Email Copied!' : PROFILE.email}</span>
                  </button>

                  <a
                    href="/Karan-Kumar-Portfolio.pdf"
                    download="Karan-Kumar-Portfolio.pdf"
                    className="soft-pill bg-[#D63A3A] text-white px-5 py-2.5 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Portfolio PDF</span>
                  </a>

                  <a
                    href="/Karan-Kumar-Resume.docx"
                    download="Karan-Kumar-Resume.docx"
                    className="soft-pill bg-[#5E8883] text-white px-5 py-2.5 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Resume (.docx)</span>
                  </a>
                </div>
              </div>

              <div className="finale-mascot relative flex flex-col items-center justify-center">
                <div className="flex items-center gap-3 mb-2">
                  <StickerHire className="w-48 -rotate-3" />
                  <StickyNote2026 label="OPEN" sub="Internships" className="rotate-6" />
                </div>
                <div className="relative flex items-center justify-center">
                  <div className="font-[family-name:var(--font-scribble)] text-5xl sm:text-6xl font-bold select-none -rotate-12 mr-2 relative">
                    <span className="absolute -top-2 left-1 text-[#F5BD38] opacity-80">BYE BYE</span>
                    <span className="relative text-[#D63A3A]">BYE BYE</span>
                  </div>
                  <img
                    src={ASSETS.mascotByeBye}
                    alt="Cartoon bowing character waving goodbye"
                    loading="lazy"
                    className="w-40 sm:w-48 h-auto object-contain drop-shadow-[0_16px_22px_rgba(21,23,27,0.2)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
