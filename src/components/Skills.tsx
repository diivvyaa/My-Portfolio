import { useState } from 'react';
import { SKILLS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...SKILLS.map((s) => s.title)];
  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((group) => group.title === selectedCategory);

  return (
    <section
      id="skills"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="04"
            title="Skills"
            subtitle="Technical foundation & human capabilities"
            description="A growing combination of academic computing exposure, creative practice, communication, and collaborative habits — presented without arbitrary scores or ratings."
          />
        </Reveal>

        {/* Interactive skill category switcher */}
        <Reveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1 border border-[#D8CEBE] bg-[#FAF6F0] p-1"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#6E2130] text-[#FAF6F0]'
                      : 'text-[#4B433E] hover:bg-[#F2EBE1] hover:text-[#1C1817]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          key={selectedCategory}
          className={`animate-panel-swap grid grid-cols-1 gap-6 ${
            visibleSkills.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2 lg:gap-8'
          }`}
        >
          {visibleSkills.map((group) => {
            const groupNumber = SKILLS.findIndex((s) => s.title === group.title) + 1;
            return (
              <article
                key={group.title}
                className="interactive-card group h-full border border-[#DED4C5] bg-[#FFFDFA] p-7 hover:border-[#6E2130] md:p-8"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#EFE7DC] pb-4">
                  <h3 className="font-serif text-[30px] font-medium leading-none text-[#1C1817] group-hover:text-[#6E2130] transition-colors">
                    {group.title}
                  </h3>
                  <span className="text-[12px] font-medium tabular-nums text-[#B08456]">
                    0{groupNumber}
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] text-[#6C6158]">
                  {group.note}
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-3.5 gap-y-2.5 text-[16px] leading-[1.6] text-[#2F2A27]">
                  {group.items.map((item, idx) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-3.5 hover:text-[#6E2130] transition-colors"
                    >
                      <span>{item}</span>
                      {idx < group.items.length - 1 && (
                        <span aria-hidden="true" className="text-[#B08456]">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
