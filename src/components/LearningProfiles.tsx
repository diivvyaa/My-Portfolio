import { ArrowUpRight, Clock } from 'lucide-react';
import { LEARNING_PROFILES } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function LearningProfiles() {
  return (
    <section
      id="learning-profiles"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="08"
            title="Coding & Learning Profiles"
            subtitle="Platforms for continuous study & practice"
            description="If you'd like to see what I'm practicing and learning day to day, feel free to explore my profiles below."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {LEARNING_PROFILES.map((profile, idx) => {
            const hasUrl = Boolean(profile.url);
            return (
              <Reveal key={profile.id} delay={idx * 50}>
                <article
                  className={`interactive-card flex h-full flex-col justify-between border p-7 md:p-8 ${
                    hasUrl
                      ? 'border-[#6E2130]/60 bg-[#FFFDFA] hover:border-[#6E2130]'
                      : 'border-[#DED4C5] bg-[#FFFDFA] hover:border-[#B08456]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-[29px] font-medium leading-[1.15] text-[#1C1817]">
                        {profile.platform}
                      </h3>
                      <span className="text-[12px] font-medium tabular-nums text-[#B08456]">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] leading-[1.68] text-[#4B433E]">
                      {profile.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#EFE7DC] pt-5">
                    {hasUrl ? (
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-2 bg-[#6E2130] px-5 py-2.5 text-[13.5px] font-medium text-[#FAF6F0] shadow-[0_8px_18px_rgba(110,33,48,0.18)] hover:bg-[#4F1520] transition-colors"
                      >
                        <span>{profile.buttonLabel}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <div className="flex flex-col items-start gap-2">
                        <span
                          aria-disabled="true"
                          className="inline-flex min-h-[40px] items-center gap-2 border border-[#DED4C5] bg-[#F5EFE6] px-4 py-2 text-[13px] font-medium text-[#6C6158] cursor-not-allowed select-none"
                        >
                          <Clock className="h-3.5 w-3.5 shrink-0 text-[#B08456]" aria-hidden="true" />
                          <span>{profile.buttonLabel}</span>
                        </span>
                        {profile.placeholderNote && (
                          <p className="text-[12.5px] text-[#6C6158]">
                            {profile.placeholderNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
