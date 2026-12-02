import { useState } from 'react';
import { HeartHandshake, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import { METRO_AREAS, TESTIMONIALS } from '../data/maidsData';

export function LocationsAndProof() {
  const [activeMetroId, setActiveMetroId] = useState<'austin' | 'houston'>('austin');
  const activeMetro = METRO_AREAS.find((m) => m.id === activeMetroId) ?? METRO_AREAS[0];

  return (
    <>
      {/* Locations Section */}
      <section id="locations" className="py-12 sm:py-14 lg:py-16 bg-[#F2F1EC] border-b border-[#E4E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] mb-1.5">
                Texas Service Regions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#161B18]">
                Locally dispatched crews across Austin and Houston.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Select Texas metro area"
              className="inline-flex items-center p-1 bg-white border border-[#E4E2DA] rounded-xl self-start md:self-auto"
            >
              {METRO_AREAS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveMetroId(area.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-10 ${
                    activeMetroId === area.id
                      ? 'bg-[#1B4D3E] text-white'
                      : 'text-[#525B56] hover:text-[#161B18]'
                  }`}
                >
                  {area.city}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E4E2DA] rounded-2xl p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-5 space-y-3.5">
              <p className="text-xs font-medium text-[#525B56]">
                {activeMetro.regionLabel} <span aria-hidden="true">·</span> {activeMetro.addressNote}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#161B18]">
                {activeMetro.city} Dispatch
              </h3>
              <p className="text-sm sm:text-base text-[#525B56] leading-relaxed">
                {activeMetro.dispatchNote}
              </p>

              <div className="pt-3.5 border-t border-[#E4E2DA] space-y-2 text-sm text-[#161B18]">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                  <span className="font-mono font-medium tabular-nums">{activeMetro.phone}</span>
                  <span className="text-[#525B56]">· {activeMetro.email}</span>
                </p>
                <p className="flex items-center gap-2.5 text-[#525B56]">
                  <MapPin className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                  <span>{activeMetro.hours}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#161B18] mb-3">
                Primary Neighborhoods &amp; Suburbs Covered
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 border-t border-[#E4E2DA] pt-3.5">
                {activeMetro.neighborhoods.map((hood) => (
                  <div
                    key={hood}
                    className="py-1.5 text-sm text-[#161B18] border-b border-[#E4E2DA]/70"
                  >
                    {hood}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews & Proof Section */}
      <section id="reviews" className="py-12 sm:py-14 lg:py-16 border-b border-[#E4E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] mb-1.5">
                Verified Client Outcomes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#161B18]">
                Trusted by Texas homeowners and offices week after week.
              </h2>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#161B18] font-medium tabular-nums">
              <Star className="w-4 h-4 fill-[#B45309] text-[#B45309]" aria-hidden="true" />
              <span>4.9 / 5.0 average across Google &amp; Birdeye</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E4E2DA] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#525B56] mb-2.5">
                    {item.metro} <span aria-hidden="true">·</span> {item.service}
                  </p>
                  <blockquote className="text-sm sm:text-base text-[#161B18] leading-relaxed mb-5">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-3.5 border-t border-[#E4E2DA]">
                  <p className="text-sm font-semibold text-[#161B18]">{item.name}</p>
                  <p className="text-xs text-[#525B56] mt-0.5">{item.neighborhood}</p>
                  <p className="text-xs font-medium text-[#1B4D3E] mt-1.5 tabular-nums">
                    {item.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Holly Moore, Guarantee & Cleaning for a Reason */}
      <section id="about" className="py-12 sm:py-14 lg:py-16 bg-[#161B18] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs sm:text-sm font-medium text-[#A7C4B5] tracking-wide">
                Family-Owned Since 2008
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Built on personal accountability, not gig-app shortcuts.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed tracking-[0.01em]">
                Founded by Holly Moore in 2008, Maids &amp; Moore grew from a neighborhood Texas
                service into an award-winning Austin and Houston cleaning company—while keeping
                direct supervisor oversight, full W-2 training, and genuine hospitality at the
                center of every visit.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/15 space-y-3">
                <ShieldCheck className="w-5 h-5 text-[#A7C4B5]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-white">
                  100% Satisfaction Guarantee
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  If anything falls short of our checklist standard, notify our team within 24
                  hours and we will return to re-clean it promptly at zero charge.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/15 space-y-3">
                <HeartHandshake className="w-5 h-5 text-[#A7C4B5]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-white">
                  Cleaning for a Reason
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  We donate recurring home cleanings to patients undergoing cancer treatment across
                  Central and Southeast Texas, recognized nationally for our community impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
