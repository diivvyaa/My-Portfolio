import { useState } from 'react';
import { ArrowUpRight, BookOpen, RotateCcw } from 'lucide-react';
import { PUBLISHED_BOOKS, type PublishedBook } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function BookCoverFrame({ book }: { book: PublishedBook }) {
  const [frontFailed, setFrontFailed] = useState(false);
  const [backFailed, setBackFailed] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const canFlip = Boolean(book.backCoverImage && !backFailed);

  if (book.coverImage && !frontFailed) {
    return (
      <div className="flex w-full max-w-[300px] flex-col items-center">
        <div
          className={`flip-scene w-full ${canFlip ? 'cursor-pointer' : ''}`}
          onClick={canFlip ? () => setFlipped((prev) => !prev) : undefined}
          onKeyDown={
            canFlip
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((prev) => !prev);
                  }
                }
              : undefined
          }
          role={canFlip ? 'button' : undefined}
          tabIndex={canFlip ? 0 : undefined}
          aria-label={
            canFlip
              ? `Flip ${book.title} to view ${flipped ? 'front' : 'back'} cover`
              : book.coverAlt
          }
        >
          <div className={`flip-card aspect-[2/3] w-full ${flipped ? 'is-flipped' : ''}`}>
            <div className="flip-face absolute inset-0 overflow-hidden border border-[#DED4C5] bg-[#ECE3D6] shadow-[0_22px_46px_rgba(28,24,23,0.18)]">
              <img
                src={book.coverImage}
                alt={book.coverAlt}
                referrerPolicy="no-referrer"
                onError={() => setFrontFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>

            {canFlip && (
              <div className="flip-face flip-face-back absolute inset-0 overflow-hidden border border-[#DED4C5] bg-[#ECE3D6] shadow-[0_22px_46px_rgba(28,24,23,0.18)]">
                <img
                  src={book.backCoverImage}
                  alt={book.backCoverAlt || `Back cover of ${book.title}`}
                  referrerPolicy="no-referrer"
                  onError={() => setBackFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {canFlip && (
          <button
            type="button"
            onClick={() => setFlipped((prev) => !prev)}
            className="mt-4 inline-flex items-center gap-2 border-b border-[#B08456] pb-0.5 text-[13px] font-medium text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{flipped ? 'View front cover' : 'Flip to back cover'}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="book-cover-3d flex aspect-[2/3] w-full max-w-[280px] flex-col justify-between border border-[#521822] bg-gradient-to-br from-[#7A2637] via-[#6E2130] to-[#4E141F] p-7 text-[#FAF6F0] shadow-[0_18px_38px_rgba(28,24,23,0.18)]">
      <div className="flex items-center justify-between border-b border-[#FAF6F0]/25 pb-3">
        <p className="font-sans text-[11px] tracking-[0.04em] text-[#FAF6F0]/80">
          Published Edition
        </p>
        <span aria-hidden="true" className="text-[11px] text-[#E5C6A0]">
          ✦
        </span>
      </div>
      <div className="my-auto py-6 text-center">
        <p className="font-serif text-[27px] font-medium leading-[1.12] tracking-[0.02em] text-[#FAF6F0]">
          {book.title}
        </p>
        <span
          aria-hidden="true"
          className="mx-auto my-4 block h-px w-10 bg-[#E5C6A0]/70"
        />
        <p className="font-serif text-[15px] italic leading-[1.45] text-[#FAF6F0]/88">
          {book.tagline}
        </p>
      </div>
      <div className="border-t border-[#FAF6F0]/25 pt-3 text-center">
        <p className="font-serif text-[20px] font-medium tracking-[0.02em] text-[#FAF6F0]">
          {book.authorCredit}
        </p>
      </div>
    </div>
  );
}

export function PublishedWork() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="published-work"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="09"
            title="Published Work"
            subtitle="Books & Creative Expression"
          />
        </Reveal>

        <div className="divide-y divide-[#E4DACB]">
          {PUBLISHED_BOOKS.map((book) => {
            const isExpanded = expandedId === book.id;
            return (
              <Reveal key={book.id}>
                <article className="grid grid-cols-1 items-center gap-10 py-4 md:grid-cols-12 md:gap-12 lg:gap-16">
                  <div className="flex justify-center md:col-span-5 md:justify-start lg:col-span-4">
                    <BookCoverFrame book={book} />
                  </div>

                  <div className="md:col-span-7 lg:col-span-8">
                    <p className="text-[13px] font-medium text-[#6E2130]">
                      By {book.authorCredit}
                      {book.authorNote && (
                        <>
                          <span aria-hidden="true" className="mx-2 text-[#B08456]">
                            ·
                          </span>
                          <span className="font-normal text-[#6C6158]">
                            {book.authorNote}
                          </span>
                        </>
                      )}
                    </p>

                    <h3 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[0.01em] text-[#1C1817]">
                      {book.title}
                    </h3>

                    <p className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.75] text-[#4B433E]">
                      {book.description}
                    </p>

                    <p className="mt-6 font-serif text-[22px] italic leading-[1.4] text-[#6E2130]">
                      “{book.tagline}”
                    </p>

                    <blockquote className="mt-5 max-w-[58ch] border-y border-[#E4DACB] py-4 font-serif text-[18px] leading-[1.58] text-[#2F2A27]">
                      “Patriarchy isn’t just about men or women. It’s about power, history, culture, and the stories we inherit without questioning.”
                      <footer className="mt-2 font-sans text-[12.5px] text-[#6C6158]">
                        From the back cover · {book.authorCredit}
                      </footer>
                    </blockquote>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      {book.amazonUrl && (
                        <a
                          href={book.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[44px] items-center gap-2 bg-[#1C1817] px-6 py-3 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#6E2130] transition-colors"
                        >
                          <span>{book.ctaLabel || 'Read on Amazon'}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === book.id ? null : book.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-[#DED4C5] bg-[#FFFDFA] px-5 py-2.5 text-[13.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>{isExpanded ? 'Hide themes' : 'Explore themes'}</span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="animate-panel-swap mt-6 border border-[#DED4C5] bg-[#FFFDFA] p-5 text-[14.5px] leading-[1.68] text-[#4B433E]">
                        <p className="font-serif text-[19px] font-medium text-[#1C1817]">
                          Themes explored in {book.title}
                        </p>
                        <p className="mt-2">
                          History · Philosophy · Religion · Modern Society · Conversations Around Equality · Building a Fairer Future
                        </p>
                        <p className="mt-3 font-serif text-[16.5px] italic text-[#6E2130]">
                          “Think. Question. Decide for yourself.”
                        </p>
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
