import { useState } from 'react';
import {
  ACADEMIC_INTERESTS,
  COURSEWORK_EXPOSURE,
  EDUCATION,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type CourseFilter = 'All' | 'Programming' | 'Technical tools' | 'Computer science';

const FILTERS: CourseFilter[] = [
  'All',
  'Programming',
  'Technical tools',
  'Computer science',
];

export function Education() {
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(EDUCATION[0].id);
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('All');

  const visibleCoursework =
    courseFilter === 'All'
      ? COURSEWORK_EXPOSURE
      : COURSEWORK_EXPOSURE.filter((c) => c.category === courseFilter);

  return (
    <section id="education" className="border-t border-[#DED4C5] bg-[#FAF6F0] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="03"
            title="Education"
            subtitle="Academic foundation & coursework"
          />
        </Reveal>

        {/* Interactive vertical academic timeline */}
        <Reveal className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-3 bottom-3 w-px bg-[#D5C9B9]"
          />

          <div className="space-y-8 md:space-y-10">
            {EDUCATION.map((entry, idx) => {
              const isFocused = selectedTimelineId === entry.id;
              return (
                <article
                  key={entry.id}
                  onClick={() => setSelectedTimelineId(entry.id)}
                  className="relative cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-10 top-6 h-[15px] w-[15px] rounded-full border-2 transition-all duration-200 ${
                      isFocused
                        ? 'scale-110 border-[#6E2130] bg-[#6E2130] shadow-[0_0_0_5px_rgba(110,33,48,0.12)]'
                        : 'border-[#B08456] bg-[#FAF6F0]'
                    }`}
                  />

                  <div
                    className={`interactive-card grid grid-cols-1 gap-4 border p-6 sm:p-8 lg:grid-cols-12 lg:gap-8 ${
                      isFocused
                        ? 'border-[#6E2130]/50 bg-[#FFFDFA] shadow-[0_12px_28px_rgba(28,24,23,0.06)]'
                        : 'border-[#E2D9CB] bg-[#FFFDFA]/60 hover:border-[#B08456]'
                    }`}
                  >
                    <div className="lg:col-span-4">
                      <p className="text-[13px] font-medium text-[#6E2130] tabular-nums">
                        {entry.period}
                      </p>
                      <p className="mt-1 text-[13px] text-[#6C6158]">
                        {entry.level}
                      </p>
                      <span className="mt-3 inline-block text-[11.5px] font-medium text-[#B08456] tabular-nums">
                        0{idx + 1} · Academic Stage
                      </span>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="font-serif text-[clamp(1.65rem,2.4vw,2.2rem)] font-medium leading-[1.14] text-[#1C1817]">
                        {entry.title}
                      </h3>
                      {entry.institution && (
                        <p className="mt-1.5 text-[15.5px] font-medium text-[#4B433E]">
                          {entry.institution}
                        </p>
                      )}

                      <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[#EBE2D6] pt-4 sm:grid-cols-2">
                        {entry.details.map((detail) => (
                          <div key={detail.label}>
                            <dt className="text-[12px] text-[#6C6158]">
                              {detail.label}
                            </dt>
                            <dd className="mt-0.5 text-[14.5px] text-[#1C1817]">
                              {detail.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive academic coursework & interests */}
        <Reveal className="mt-20 grid grid-cols-1 gap-12 border-t border-[#DED4C5] pt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h3 className="font-serif text-[28px] font-medium text-[#1C1817]">
              Academic coursework &amp; exposure
            </h3>
            <p className="mt-2 max-w-[60ch] text-[14.5px] leading-relaxed text-[#6C6158]">
              Subjects and tools encountered through formal coursework and foundational academic study, distinguished from specialized industry expertise.
            </p>

            {/* Interactive category filter */}
            <div
              role="tablist"
              aria-label="Filter coursework by category"
              className="mt-6 inline-flex flex-wrap gap-1 border border-[#DED4C5] bg-[#F2EBE1] p-1"
            >
              {FILTERS.map((filter) => {
                const isActive = courseFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCourseFilter(filter)}
                    className={`min-h-[36px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#6E2130] text-[#FAF6F0]'
                        : 'text-[#4B433E] hover:bg-[#FAF6F0] hover:text-[#1C1817]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div key={courseFilter} className="animate-panel-swap mt-7 space-y-5">
              {visibleCoursework.map((group) => (
                <div
                  key={group.category}
                  className="interactive-card grid grid-cols-1 gap-2 border border-[#E2D9CB] bg-[#FFFDFA] p-5 sm:grid-cols-12 sm:items-center sm:gap-6 hover:border-[#6E2130]/50"
                >
                  <h4 className="text-[13.5px] font-medium text-[#6E2130] sm:col-span-4">
                    {group.category}
                  </h4>
                  <p className="text-[15px] leading-[1.65] text-[#1C1817] sm:col-span-8">
                    {group.items.map((item, i) => (
                      <span key={item}>
                        {item}
                        {i < group.items.length - 1 && (
                          <span aria-hidden="true" className="mx-2.5 text-[#B08456]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-serif text-[28px] font-medium text-[#1C1817]">
              Academic interests
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#6C6158]">
              Fields that guide ongoing reading, inquiry, and independent exploration.
            </p>

            <ul className="mt-7 divide-y divide-[#E4DACB] border border-[#E2D9CB] bg-[#FFFDFA]">
              {ACADEMIC_INTERESTS.map((interest, idx) => (
                <li
                  key={interest}
                  className="group flex items-baseline gap-4 px-5 py-3.5 text-[15px] text-[#2F2A27] hover:bg-[#F6E9EC]/60 hover:text-[#6E2130] transition-colors"
                >
                  <span className="text-[12px] font-medium tabular-nums text-[#B08456]">
                    0{idx + 1}
                  </span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
