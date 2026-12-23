import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const primaryLinks = NAV_ITEMS.filter((item) => item.primary);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIndexOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIndexOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setIndexOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || indexOpen
          ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#DED4C5]'
          : 'bg-[#FAF6F0]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* Subtle scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#6E2130] to-[#B08456] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-[22px] font-semibold tracking-[-0.015em] text-[#1C1A19] whitespace-nowrap shrink-0 hover:text-[#63222E] transition-colors"
        >
          Divyanshi Dhingra
        </a>

        {/* Zone 2: Clean single-line links + expandable index of all 11 sections */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {primaryLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#63222E]'
                    : 'text-[#4D4742] hover:text-[#1C1A19]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#63222E] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setIndexOpen((prev) => !prev)}
              aria-expanded={indexOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 py-1 text-[13.5px] font-medium text-[#4D4742] hover:text-[#1C1A19] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>All Sections</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  indexOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {indexOpen && (
              <div
                role="menu"
                aria-label="Full portfolio directory"
                className="absolute right-0 top-full mt-3 w-72 border border-[#DDD6CA] bg-[#FDFCFA] p-3 shadow-[0_14px_40px_rgba(28,26,25,0.08)]"
              >
                <div className="mb-2 border-b border-[#EDE7DC] px-2.5 pb-2 text-[12px] text-[#6B635C]">
                  Navigate portfolio
                </div>
                <ul className="grid grid-cols-1 gap-0.5">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id} role="none">
                        <a
                          role="menuitem"
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.id);
                          }}
                          className={`flex items-center justify-between px-2.5 py-2 text-[13.5px] transition-colors ${
                            isActive
                              ? 'bg-[#F4ECEE] text-[#63222E] font-medium'
                              : 'text-[#4D4742] hover:bg-[#F3EFE8] hover:text-[#1C1A19]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-[11.5px] tabular-nums text-[#6B635C]">
                              {item.index}
                            </span>
                            <span>{item.label}</span>
                          </span>
                          {isActive && (
                            <span className="text-[11px] text-[#63222E]">Current</span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single primary action / mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center bg-[#63222E] px-5 py-2 text-[13px] font-medium text-[#FAF8F4] hover:bg-[#4A1720] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center text-[#1C1A19] hover:text-[#63222E] lg:hidden transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer listing all 11 sections */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-[#FAF8F4] border-t border-[#DDD6CA] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto max-w-[640px] px-6 py-8">
            <p className="mb-5 text-[12px] font-medium text-[#6B635C]">
              Directory — 11 Sections
            </p>
            <ul className="divide-y divide-[#EDE7DC] border-y border-[#DDD6CA]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex min-h-[48px] items-center justify-between py-3 transition-colors ${
                        isActive ? 'text-[#63222E]' : 'text-[#1C1A19] hover:text-[#63222E]'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[12px] tabular-nums text-[#6B635C]">
                          {item.index}
                        </span>
                        <span className="font-serif text-[23px] font-medium leading-none">
                          {item.label}
                        </span>
                      </span>
                      {isActive && (
                        <span className="text-[12px] text-[#63222E]">Active</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 font-serif text-[17px] italic text-[#6B635C]">
              Curious by nature. Creative by approach. Driven by innovation.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
