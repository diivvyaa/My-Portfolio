import { MARQUEE_ITEMS } from '../data/portfolio';

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core themes"
      className="marquee-container relative overflow-hidden border-y border-[#DED4C5] bg-[#6E2130] py-3.5 text-[#FAF6F0]"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center whitespace-nowrap font-serif text-[19px] font-medium italic tracking-[0.015em] text-[#FAF6F0]/95"
          >
            <span className="px-6">{item}</span>
            <span aria-hidden="true" className="text-[#D8B48A]">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
