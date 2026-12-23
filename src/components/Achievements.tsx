import { useState } from 'react';
import { ACTIVITY_GROUPS, BEYOND_ACADEMICS_INTRO } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const filterNames = ['All', ...ACTIVITY_GROUPS.map((g) => g.title)];
  const visibleGroups =
    selectedGroup === 'All'
      ? ACTIVITY_GROUPS
      : ACTIVITY_GROUPS.filter((g) => g.title === selectedGroup);

  return (
    <section
      id="achievements"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="07"
            title="Beyond Academics"
            subtitle="Participation, discipline & creative engagement"
            description={BEYOND_ACADEMICS_INTRO}
          />
        </Reveal>

        {/* Interactive activity category filter */}
        <Reveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter activities by area"
            className="flex flex-wrap gap-2"
          >
            {filterNames.map((name) => {
              const isActive = selectedGroup === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedGroup(name)}
                  className={`min-h-[38px] border px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                      : 'border-[#DED4C5] bg-[#FFFDFA] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          key={selectedGroup}
          className={`animate-panel-swap grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1
              ? 'max-w-xl grid-cols-1'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => {
            const idx = ACTIVITY_GROUPS.findIndex((g) => g.title === group.title);
            const isHighlighted = highlighted === group.title;
            return (
              <article
                key={group.title}
                onClick={() =>
                  setHighlighted((prev) => (prev === group.title ? null : group.title))
                }
                className={`interactive-card flex h-full flex-col border p-7 cursor-pointer ${
                  isHighlighted
                    ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0] shadow-[0_14px_30px_rgba(110,33,48,0.2)]'
                    : 'border-[#DED4C5] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130]'
                }`}
              >
                <span
                  className={`text-[12px] font-medium tabular-nums ${
                    isHighlighted ? 'text-[#E5C6A0]' : 'text-[#B08456]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-[25px] font-medium leading-[1.18]">
                  {group.title}
                </h3>
                <ul
                  className={`mt-5 space-y-2.5 text-[14.5px] leading-[1.6] ${
                    isHighlighted ? 'text-[#FAF6F0]/90' : 'text-[#4B433E]'
                  }`}
                >
                  {group.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden="true"
                        className={isHighlighted ? 'text-[#E5C6A0]' : 'text-[#B08456]'}
                      >
                        ·
                      </span>
                      <span>{item}</span>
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
