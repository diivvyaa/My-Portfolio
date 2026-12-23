import { ArrowDownToLine, FileText } from 'lucide-react';
import { RESUME } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface ResumeProps {
  onNavigate: (sectionId: string) => void;
}

export function Resume({ onNavigate }: ResumeProps) {
  const hasPdf = Boolean(RESUME.pdfUrl);

  return (
    <section
      id="resume"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="10"
            title="Resume"
            subtitle="Curriculum vitae"
          />
        </Reveal>

        <Reveal>
          <div className="interactive-card grid grid-cols-1 gap-10 border border-[#DED4C5] bg-[#FFFDFA] p-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 hover:border-[#B08456]">
            <div className="lg:col-span-7">
              <p className="max-w-[58ch] text-[15.5px] leading-[1.72] text-[#4D4742]">
                {RESUME.intro}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-y-2.5 text-[14px] text-[#2F2B28] sm:grid-cols-2 sm:gap-x-6">
                {RESUME.sectionsPreview.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span aria-hidden="true" className="text-[#63222E]">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start border-t border-[#ECE6DC] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {hasPdf ? (
                <a
                  href={RESUME.pdfUrl}
                  download={RESUME.fileName}
                  className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#63222E] px-6 py-3 text-[14px] font-medium text-[#FAF8F4] hover:bg-[#4A1720] transition-colors"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              ) : (
                <>
                  <div className="inline-flex min-h-[46px] items-center gap-2.5 border border-[#D8D0C4] bg-[#F6F3EE] px-5 py-3 text-[13.5px] font-medium text-[#6B635C] cursor-not-allowed select-none">
                    <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Resume PDF — Upload Pending</span>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#6B635C]">
                    The finalized curriculum vitae PDF will be attached here for direct download once ready.
                  </p>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="mt-4 border-b border-[#1C1A19] pb-0.5 text-[13px] font-medium text-[#1C1A19] hover:border-[#63222E] hover:text-[#63222E] transition-colors"
                  >
                    Inquire via Contact
                  </a>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
