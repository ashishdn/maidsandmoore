import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/maidsData';

interface FaqAndFooterProps {
  onNavigateQuote: () => void;
}

export function FaqAndFooter({ onNavigateQuote }: FaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      {/* FAQ Section */}
      <section className="py-12 sm:py-14 border-b border-[#E4E2DA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] mb-1.5">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#161B18]">
              Everything to know before your first clean.
            </h2>
          </div>

          <div className="divide-y divide-[#E4E2DA] border-y border-[#E4E2DA]">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#161B18] group-hover:text-[#1B4D3E] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#525B56] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1B4D3E]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 sm:pb-5 pr-8 text-sm sm:text-base text-[#525B56] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#FAFAF8] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E4E2DA]">
            <div className="md:col-span-5 space-y-3">
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-tight text-[#161B18] inline-block"
              >
                Maids &amp; Moore
              </a>
              <p className="text-sm text-[#525B56] max-w-sm leading-relaxed">
                Family-owned residential and commercial cleaning across Austin and Houston since
                2008. Licensed, bonded, insured, and backed by a 100% satisfaction guarantee.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#161B18]">Explore</h3>
              <ul className="space-y-2 text-sm text-[#525B56]">
                <li>
                  <a href="#services" className="hover:text-[#161B18] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#checklist" className="hover:text-[#161B18] transition-colors">
                    Checklist
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-[#161B18] transition-colors">
                    Locations
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#161B18] transition-colors">
                    Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#161B18]">Local Offices</h3>
              <ul className="space-y-2 text-sm text-[#525B56] tabular-nums">
                <li>Austin: (512) 555-0148</li>
                <li>Houston: (713) 555-0192</li>
                <li>Mon – Sat · 8:00 AM – 6:00 PM</li>
              </ul>
            </div>

            <div className="md:col-span-2 flex md:justify-end items-start">
              <button
                type="button"
                onClick={onNavigateQuote}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get Instant Quote
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525B56]">
            <p>© {new Date().getFullYear()} Maids &amp; Moore. All rights reserved.</p>
            <p>
              Austin &amp; Houston, Texas <span aria-hidden="true">·</span> Cleaning for a Reason
              Partner
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
