import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowRight, BookOpen } from 'lucide-react';
import {
  ASSETS,
  HERO,
  PORTFOLIO_DIMENSIONS,
  ROTATING_FOCUS,
} from '../data/portfolio';
import { MarqueeRibbon } from './MarqueeRibbon';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    const timer = window.setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % ROTATING_FOCUS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePhotoMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -6;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <>
      <section
        id="home"
        className="hero-warm-canvas relative pt-24 pb-14 sm:pt-28 md:pt-30 md:pb-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          {/* Split-screen editorial hero */}
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between lg:col-span-7 lg:py-1">
              <div>
                <p className="font-sans text-[13.5px] font-medium text-[#6E2130]">
                  Birla Institute of Technology, Mesra · BCA in AI &amp; Machine Learning
                </p>

                <p className="mt-4 font-serif text-[clamp(1.3rem,1.9vw,1.55rem)] italic text-[#6C6158]">
                  {HERO.greeting}
                </p>

                <h1 className="mt-0.5 font-serif text-[clamp(2.85rem,5.4vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.025em] text-[#1C1817]">
                  {HERO.name}
                </h1>

                {/* Interactive rotating focus cue */}
                <div
                  className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[14.5px] text-[#4B433E]"
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                >
                  <span>Exploring the space of</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFocusIndex((prev) => (prev + 1) % ROTATING_FOCUS.length)
                    }
                    title="Click to cycle focus area"
                    className="inline-flex min-h-[28px] items-center border-b border-[#B08456] pb-0.5 font-serif text-[20px] font-semibold italic leading-none text-[#6E2130] hover:border-[#6E2130] transition-colors cursor-pointer"
                  >
                    <span key={focusIndex} className="animate-phrase-in">
                      {ROTATING_FOCUS[focusIndex]}
                    </span>
                  </button>
                </div>

                <p className="mt-4 max-w-[60ch] font-sans text-[14px] font-medium leading-[1.5] text-[#4B433E]">
                  {HERO.headline}
                </p>

                <div className="mt-4 max-w-[60ch] space-y-3 text-[15px] leading-[1.68] text-[#4B433E]">
                  {HERO.intro.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <p className="mt-5 font-serif text-[clamp(1.28rem,1.9vw,1.6rem)] italic leading-[1.35] text-[#6E2130]">
                  “{HERO.tagline}”
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href={HERO.primaryAction.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects');
                  }}
                  className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#6E2130] px-7 py-3 text-[14px] font-medium text-[#FAF6F0] shadow-[0_8px_22px_rgba(110,33,48,0.2)] hover:bg-[#4F1520] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(110,33,48,0.28)] transition-all duration-200 whitespace-nowrap"
                >
                  <span>{HERO.primaryAction.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={HERO.secondaryAction.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 border-b border-[#1C1817] pb-0.5 text-[14px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors whitespace-nowrap"
                >
                  <span>{HERO.secondaryAction.label}</span>
                </a>
              </div>
            </div>

            <figure className="flex flex-col lg:col-span-5">
              <div className="relative flex-1">
                {/* Soft atmospheric halo behind the portrait that subtly tracks cursor tilt */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(65%_60%_at_50%_45%,rgba(110,33,48,0.22),rgba(28,24,23,0.1)_55%,transparent_80%)] blur-2xl transition-transform duration-500 ease-out"
                  style={{
                    transform: `translate(${tilt.x * -2.2}px, ${tilt.y * 2.2}px)`,
                  }}
                />
                <div
                  onMouseMove={handlePhotoMove}
                  onMouseLeave={resetTilt}
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#1C1A19] shadow-[0_30px_68px_-14px_rgba(28,24,23,0.42)] ring-1 ring-[#1C1817]/15 transition-transform duration-300 ease-out lg:h-full lg:min-h-[470px] lg:aspect-auto"
                  style={{
                    transform: `perspective(1100px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                  }}
                >
                  {!imageError ? (
                    <>
                      <img
                        src={ASSETS.portrait}
                        alt="Portrait of Divyanshi Dhingra wearing round glasses, a white collared shirt, and a dark blazer against a charcoal backdrop"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                      />
                      {/* Subtle inner rim sheen and soft bottom depth vignette */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10 bg-gradient-to-t from-[#141211]/35 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F2EBE1] p-10 text-center">
                      <BookOpen className="h-8 w-8 text-[#6E2130]/70" aria-hidden="true" />
                      <p className="mt-4 font-serif text-xl italic text-[#4B433E]">
                        {HERO.tagline}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <figcaption className="mt-4 text-[12.5px] leading-relaxed text-[#6C6158]">
                Divyanshi Dhingra · Birla Institute of Technology, Mesra
              </figcaption>
            </figure>
          </div>

          {/* Interactive 4-column Dimensions of Inquiry strip */}
          <div className="mt-16 border-t border-[#DED4C5] pt-10 md:mt-20">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <p className="text-[12.5px] font-medium text-[#6C6158]">
                Dimensions of Inquiry
              </p>
              <p className="hidden text-[12.5px] text-[#6C6158] sm:block">
                Choose a thread to explore
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO_DIMENSIONS.map((dim, idx) => (
                <a
                  key={dim.title}
                  href={dim.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(dim.href.replace('#', ''));
                  }}
                  className="interactive-card group flex flex-col justify-between border border-[#E2D9CB] bg-[#FFFDFA]/85 p-6 hover:border-[#6E2130] hover:bg-[#FFFDFA]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium tabular-nums text-[#B08456]">
                        0{idx + 1}
                      </span>
                      <ArrowDownRight
                        className="h-4 w-4 text-[#6C6158] transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#6E2130]"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-3 font-serif text-[24px] font-medium leading-[1.18] text-[#1C1817] group-hover:text-[#6E2130] transition-colors">
                      {dim.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#4B433E]">
                      {dim.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MarqueeRibbon />
    </>
  );
}
