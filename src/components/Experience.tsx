import { EXPERIENCES, EXPERIENCE_INTRO } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="06"
            title="Experience"
            subtitle="Learning beyond the classroom"
          />
        </Reveal>

        {EXPERIENCES.length > 0 ? (
          <Reveal className="divide-y divide-[#D5CEC2] border-y border-[#D5CEC2]">
            {EXPERIENCES.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-4 py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="text-[13.5px] font-medium text-[#63222E] tabular-nums">
                    {item.period}
                  </p>
                  {item.location && (
                    <p className="mt-1 text-[13px] text-[#6B635C]">
                      {item.location}
                    </p>
                  )}
                </div>
                <div className="lg:col-span-8">
                  <h3 className="font-serif text-[27px] font-medium leading-[1.2] text-[#1C1A19]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[#4D4742]">
                    {item.organization}
                  </p>
                  <p className="mt-3 max-w-[62ch] text-[15.5px] leading-[1.7] text-[#4D4742]">
                    {item.summary}
                  </p>
                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-[14.5px] text-[#4D4742]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-baseline gap-2.5">
                          <span aria-hidden="true" className="text-[#63222E]">
                            —
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </Reveal>
        ) : (
          <Reveal>
            <div className="grid grid-cols-1 gap-8 border-t border-[#D5CEC2] pt-8 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-8">
                <p className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] font-normal leading-[1.42] text-[#1C1A19]">
                  “{EXPERIENCE_INTRO}”
                </p>
              </div>
              <div className="flex flex-col justify-end lg:col-span-4">
                <p className="border-t border-[#D5CEC2] pt-4 text-[13.5px] leading-[1.65] text-[#6B635C]">
                  I’m still early in my journey—as I wrap up internships, team roles, and new opportunities, I’ll share what I worked on and learned right here.
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
