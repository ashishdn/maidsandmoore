import { ArrowRight, Check } from 'lucide-react';
import { HERO_IMAGE } from '../data/maidsData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartQuote: () => void;
}

const TRUST_METRICS = [
  {
    value: 'Since 2008',
    label: 'Family-owned & operated in Texas',
  },
  {
    value: '4.9 / 5.0',
    label: 'Average rating across 1,400+ reviews',
  },
  {
    value: '100%',
    label: '24-hour satisfaction re-clean guarantee',
  },
  {
    value: 'W-2 Staff',
    label: 'Background-checked, bonded & insured',
  },
];

export function HeroSection({ onStartQuote }: HeroSectionProps) {
  return (
    <section id="top" className="pt-6 pb-10 sm:pt-9 sm:pb-12 lg:pt-10 lg:pb-14 border-b border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column split with matched, compact height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Left Proposition Column */}
          <div className="lg:col-span-5 flex flex-col justify-center py-1">
            <p className="text-xs sm:text-sm font-medium text-[#525B56] tracking-normal mb-3.5">
              Austin &amp; Houston <span aria-hidden="true">·</span> Residential &amp; Commercial{' '}
              <span aria-hidden="true">·</span> Est. 2008
            </p>

            <h1
              className="font-display font-semibold tracking-tight text-[#161B18] leading-[1.08] mb-4"
              style={{ fontSize: 'clamp(2.15rem, 3.7vw, 3.4rem)' }}
            >
              Thoughtful home &amp; office cleaning across Texas.
            </h1>

            <p className="text-base text-[#525B56] leading-relaxed max-w-xl mb-5">
              Maids &amp; Moore brings vetted, W-2 cleaning teams, eco-conscious supplies, and
              consistent room-by-room care to homes and workspaces throughout Austin and Houston.
            </p>

            <ul className="space-y-2 mb-6 text-sm text-[#161B18]">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                <span>All supplies &amp; HEPA equipment brought to every visit</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                <span>Flexible weekly, bi-weekly, deep, and make-ready cleans</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartQuote}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm sm:text-base font-semibold text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Calculate Your Estimate
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center min-h-11 text-sm sm:text-base font-semibold text-[#161B18] hover:text-[#1B4D3E] underline underline-offset-4 decoration-[#E4E2DA] hover:decoration-[#1B4D3E] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Architectural Photography Column */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[250px] sm:min-h-[340px] lg:min-h-[410px] rounded-2xl overflow-hidden border border-[#E4E2DA] bg-[#EAE8DF]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Sunlit modern Austin living room with freshly cleaned hardwood floors and linen seating"
                aspectClassName="aspect-[16/9] lg:aspect-auto lg:h-full"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-white/95">
                  Proud partner of Cleaning for a Reason <span aria-hidden="true">·</span> Free
                  cleans for cancer patients
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Trust & Proof Strip directly below hero split */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E4E2DA] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E4E2DA]">
          {TRUST_METRICS.map((metric, idx) => (
            <div
              key={metric.value}
              className={`p-4 sm:p-5 ${idx >= 2 ? 'sm:border-t lg:border-t-0 border-[#E4E2DA]' : ''}`}
            >
              <p className="font-display text-lg sm:text-xl font-semibold text-[#161B18] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#525B56] leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
