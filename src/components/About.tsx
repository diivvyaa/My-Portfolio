import { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { ABOUT, ASSETS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const [imageError, setImageError] = useState(false);
  const [activeThemeIndex, setActiveThemeIndex] = useState<number>(0);

  const activeTheme = ABOUT.themes[activeThemeIndex];

  return (
    <section
      id="about"
      className="bg-[#F2EBE1] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader index="02" title="About Me" subtitle="An interdisciplinary perspective" />
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6 space-y-5 text-[16px] leading-[1.78] text-[#2F2A27]">
            {ABOUT.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[62ch]">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={80} className="lg:col-span-6">
            <figure>
              <div className="group aspect-[4/3] w-full overflow-hidden border border-[#DED4C5] bg-[#E5DBCE] shadow-[0_18px_40px_rgba(28,24,23,0.08)]">
                {!imageError ? (
                  <img
                    src={ASSETS.aboutInterdisciplinary}
                    alt="Minimalist editorial composition of an optical glass prism, botanical microscope slide, open cream notebook, and matte pen on warm limestone"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <Compass className="h-8 w-8 text-[#6E2130]/70" aria-hidden="true" />
                    <p className="mt-3 font-serif text-lg italic text-[#4B433E]">
                      Technology, life sciences, and creative inquiry.
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 text-[12.5px] leading-relaxed text-[#6C6158]">
                Connecting life sciences, computation, and writing into a coherent mode of inquiry.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Interactive Beyond the Resume subsection */}
        <Reveal className="mt-20 border-t border-[#D6CABB] pt-14 md:mt-24 md:pt-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-medium text-[#6E2130]">
                Reflection
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.12] text-[#1C1817]">
                {ABOUT.beyondTitle}
              </h3>
              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#4B433E]">
                {ABOUT.reflection.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Active spotlight note controlled by selecting a theme card */}
              <div
                key={activeTheme.title}
                className="animate-panel-swap mt-8 border border-[#D8CEBE] bg-[#FFFDFA] p-6"
              >
                <p className="text-[12px] font-medium text-[#B08456] tabular-nums">
                  In focus · 0{activeThemeIndex + 1} / 0{ABOUT.themes.length}
                </p>
                <p className="mt-2 font-serif text-[23px] font-medium leading-snug text-[#6E2130]">
                  {activeTheme.title}
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.68] text-[#4B433E]">
                  {activeTheme.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-4 text-[12.5px] text-[#6C6158]">
                Select any theme below to bring it into focus
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT.themes.map((theme, idx) => {
                  const isActive = idx === activeThemeIndex;
                  return (
                    <button
                      key={theme.title}
                      type="button"
                      onClick={() => setActiveThemeIndex(idx)}
                      aria-pressed={isActive}
                      className={`interactive-card group flex flex-col items-start border p-5 text-left cursor-pointer ${
                        isActive
                          ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0] shadow-[0_14px_30px_rgba(110,33,48,0.18)]'
                          : 'border-[#DED4C5] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`text-[12px] tabular-nums ${
                            isActive ? 'text-[#E5C6A0]' : 'text-[#B08456]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isActive
                              ? 'text-[#FAF6F0] translate-x-0.5 -translate-y-0.5'
                              : 'text-[#6C6158] group-hover:text-[#6E2130] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="mt-3 font-serif text-[22px] font-medium leading-snug">
                        {theme.title}
                      </h4>
                      <p
                        className={`mt-2 text-[14px] leading-[1.6] ${
                          isActive ? 'text-[#FAF6F0]/85' : 'text-[#4B433E]'
                        }`}
                      >
                        {theme.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
