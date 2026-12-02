import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, ServiceId } from '../data/maidsData';
import { ResilientImage } from './ResilientImage';

interface ServicesShowcaseProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesShowcase({ onSelectService }: ServicesShowcaseProps) {
  const [featuredService, ...secondaryServices] = SERVICES;

  return (
    <section id="services" className="py-12 sm:py-14 lg:py-16 border-b border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] mb-1.5">
              Cleaning Programs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#161B18]">
              Tailored care for lived-in homes, move-ins, and workspaces.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#525B56] max-w-md leading-relaxed">
            Every visit follows a documented quality checklist with all supplies, HEPA vacuums,
            and stone-safe products provided by our team.
          </p>
        </div>

        {/* 1 + 3 Asymmetric Layout: eliminates vertical row-stretching voids */}
        <div className="space-y-6">
          {/* Marquee Service 01: Full-width balanced horizontal showcase */}
          <article className="group bg-white border border-[#E4E2DA] rounded-2xl overflow-hidden transition-colors duration-150 hover:border-[#1B4D3E]/50">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-[#EAE8DF]">
                <ResilientImage
                  src={featuredService.image}
                  alt={featuredService.imageAlt}
                  aspectClassName="aspect-[16/10] lg:h-full"
                  className="transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-7 lg:p-8 flex flex-col justify-center">
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-medium text-[#525B56] tabular-nums">
                      {featuredService.number}
                    </span>
                    <span className="text-xs font-medium text-[#1B4D3E]">
                      Most Popular · {featuredService.subtitle}
                    </span>
                  </div>
                  <span className="text-xs text-[#525B56] tabular-nums">
                    From{' '}
                    <strong className="text-[#161B18] font-semibold">
                      ${featuredService.startingPrice}
                    </strong>{' '}
                    {featuredService.unitLabel}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#161B18] tracking-tight mb-2.5">
                  {featuredService.title}
                </h3>

                <p className="text-sm sm:text-base text-[#525B56] leading-relaxed mb-5 max-w-2xl">
                  {featuredService.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {featuredService.highlights.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 p-3 rounded-xl bg-[#FAFAF8] border border-[#E4E2DA] text-xs sm:text-sm text-[#161B18]"
                    >
                      <Check
                        className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E4E2DA] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(featuredService.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:text-[#143B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-10"
                  >
                    Price this service
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#525B56]">
                    Save up to 20% with recurring weekly or bi-weekly visits
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Services 02, 03, 04: Uniform 3-column grid with tight proportions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col bg-white border border-[#E4E2DA] rounded-2xl overflow-hidden transition-colors duration-150 hover:border-[#1B4D3E]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE8DF]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    aspectClassName="aspect-[16/10]"
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-1.5">
                      <span className="font-mono text-xs font-medium text-[#525B56] tabular-nums">
                        {service.number}
                      </span>
                      <span className="text-xs text-[#525B56] tabular-nums">
                        From{' '}
                        <strong className="text-[#161B18] font-semibold">
                          ${service.startingPrice}
                        </strong>{' '}
                        {service.unitLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#161B18] tracking-tight mb-1">
                      {service.title}
                    </h3>

                    <p className="text-xs font-medium text-[#525B56] mb-3">{service.subtitle}</p>

                    <p className="text-sm text-[#525B56] leading-relaxed mb-4">
                      {service.summary}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#161B18]"
                        >
                          <Check
                            className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3.5 border-t border-[#E4E2DA] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:text-[#143B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-10"
                    >
                      Price this service
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#525B56]">Supplies included</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
