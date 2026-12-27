import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/pageContent';

interface FaqSectionProps {
  onRequestReview: () => void;
}

export function FaqSection({ onRequestReview }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      className="bg-white border-t border-[#E2E8EE] py-16 sm:py-22"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#556476]">
              Clear answers about calculating electricity and gas bills, understanding tariff charges,
              and comparing business energy rates in the UK.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onRequestReview}
                className="text-sm font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] rounded-xs"
              >
                Request a free tariff review
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E8EE] border-t border-b border-[#E2E8EE]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      id={`${item.id}-trigger`}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] focus-visible:ring-inset rounded-sm"
                    >
                      <span className="text-base sm:text-[17px] font-semibold text-[#0F1E2E] group-hover:text-[#0D7A67] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 text-[#556476] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0D7A67]' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      role="region"
                      aria-labelledby={`${item.id}-trigger`}
                      className="pb-5 pr-8"
                    >
                      <p className="text-[15px] leading-relaxed text-[#334155]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
