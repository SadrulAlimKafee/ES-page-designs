import { useState } from 'react';
import { ChevronDown, User, UtensilsCrossed, X } from 'lucide-react';
import {
  LONDON_FAQ_ITEMS,
  LONDON_IMAGES,
  SPICE_HUT_COMPARISON_ROWS,
} from '../../data/londonPageContent';

interface LondonTrustAndFaqSectionsProps {
  onCompareClick: () => void;
}

export function LondonTrustAndFaqSections({
  onCompareClick,
}: LondonTrustAndFaqSectionsProps) {
  const [restaurantImgError, setRestaurantImgError] = useState(false);
  const [founderImgError, setFounderImgError] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(LONDON_FAQ_ITEMS[0].id);
  const [activeModal, setActiveModal] = useState<'case-study' | 'author' | null>(null);

  return (
    <>
      {/* 7. Case Study: Spice Hut Leyton */}
      <section id="case-study" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Image Panel */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden bg-[#DCE5EB]">
                {!restaurantImgError ? (
                  <img
                    src={LONDON_IMAGES.leytonRestaurant}
                    alt="Interior of an independent East London restaurant in evening service"
                    referrerPolicy="no-referrer"
                    onError={() => setRestaurantImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#DCE5EB] to-[#C2D0DC] text-[#0F1E2E]">
                    <UtensilsCrossed className="w-10 h-10 mb-3 text-[#0D7A67]" aria-hidden="true" />
                    <p className="text-sm font-semibold">Spice Hut Leyton</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1E2E]/90 via-[#0F1E2E]/50 to-transparent p-6 pt-16 text-white">
                  <p className="text-xs text-[#C7D7E6]">Leyton, East London · Hospitality</p>
                  <p className="mt-1 font-mono text-2xl font-medium tabular-nums">
                    £10,000+ combined annual savings
                  </p>
                </div>
              </div>
            </div>

            {/* Right Narrative & Cost Table */}
            <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#0D7A67]">
                  A London Business We Helped: Spice Hut Leyton
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                  How a restaurant in Leyton reduced its annual energy costs by more than £7,000
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                <p>
                  Spice Hut Leyton had been operating on existing gas and electricity contracts
                  without regularly checking whether the rates remained competitive.
                </p>
                <p>
                  Its annual energy expenditure had reached more than £25,000. The business wanted
                  to understand whether reviewing its existing arrangements could reduce its
                  operating costs.
                </p>
                <p>
                  Energy Solutions reviewed the restaurant&apos;s existing energy contracts,
                  examined its consumption and compared available supplier quotations.
                </p>
                <p>
                  Following the review and switch to better-value energy agreements, its annual
                  energy costs reduced to approximately £18,000.
                </p>
              </div>

              <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F6F8F9] border-b border-[#DCE3EA]">
                      <th scope="col" className="py-3 px-5 text-xs font-semibold text-[#475569]">
                        Cost comparison
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-5 text-xs font-semibold text-[#475569] text-right"
                      >
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F6]">
                    {SPICE_HUT_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.label}
                        className={row.highlight ? 'bg-[#EBF5F3]/60' : 'bg-white'}
                      >
                        <td
                          className={`py-3 px-5 text-sm ${
                            row.highlight ? 'font-semibold text-[#0F1E2E]' : 'text-[#334155]'
                          }`}
                        >
                          {row.label}
                        </td>
                        <td
                          className={`py-3 px-5 font-mono text-sm text-right tabular-nums whitespace-nowrap ${
                            row.highlight ? 'font-semibold text-[#095F50]' : 'text-[#0F1E2E]'
                          }`}
                        >
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
                <p>
                  The wider review also covered the restaurant&apos;s card payment arrangements,
                  producing a further <strong className="font-semibold text-[#0F1E2E]">£3,240</strong>{' '}
                  in annual payment savings.
                </p>
                <p className="font-semibold text-[#0F1E2E]">
                  The combined annual savings exceeded £10,000.
                </p>
                <p>
                  For a restaurant operating in Leyton, reviewing both energy and payment costs
                  helped identify expenditure that had previously gone unchecked.
                </p>
                <p className="text-[#556476]">
                  This is why comparing the actual cost of your existing arrangements against
                  available alternatives matters. A business shouldn&apos;t assume that its current
                  contract remains competitive simply because its bills are being paid.
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setActiveModal('case-study')}
                  className="text-sm font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] rounded-xs"
                >
                  Read the full Spice Hut Leyton case study
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. About the Author */}
      <section
        id="author"
        className="bg-white border-t border-b border-[#E2E8EE] py-14 sm:py-18"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F6F8F9] border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start gap-7">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl overflow-hidden bg-[#DCE5EB] shrink-0">
              {!founderImgError ? (
                <img
                  src={LONDON_IMAGES.founderPortrait}
                  alt="Abdullah Shoaib, Founder and CEO of Energy Solutions"
                  referrerPolicy="no-referrer"
                  onError={() => setFounderImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#0D7A67]">
                  <User className="w-10 h-10" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#556476]">About the Author</p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1E2E]">
                  Abdullah Shoaib – Founder &amp; CEO, Energy Solutions
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                <p>
                  Abdullah Shoaib is the Founder and CEO of Energy Solutions, established in 2016.
                  His experience covers UK commercial electricity and gas procurement, energy
                  tariffs, supplier relationships, metering and contract management.
                </p>
                <p>
                  Through his work with UK businesses, Abdullah focuses on helping business owners
                  understand their energy costs, compare supplier offers and make informed decisions
                  about commercial energy contracts.
                </p>
                <p>
                  His approach is straightforward: understand the business&apos;s actual
                  requirements, compare the available options and explain the costs before
                  recommending a contract.
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setActiveModal('author')}
                  className="text-sm font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] rounded-xs"
                >
                  Read Abdullah Shoaib&apos;s full author profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs for London Businesses */}
      <section id="london-faqs" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                Commercial Energy Comparison FAQs for London Businesses
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#556476]">
                Practical answers about London postcode pricing, supplier renewals, standing
                charges, and moving into new commercial premises.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onCompareClick}
                  className="text-sm font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4 cursor-pointer"
                >
                  Request a tailored London quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E2E8EE] border-t border-b border-[#E2E8EE]">
              {LONDON_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        id={`${item.id}-trigger`}
                        aria-expanded={isOpen}
                        aria-controls={`${item.id}-panel`}
                        onClick={() => setOpenFaqId((prev) => (prev === item.id ? null : item.id))}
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
                        className="pb-5 pr-8 space-y-3"
                      >
                        {item.paragraphs.map((p) => (
                          <p key={p} className="text-[15px] leading-relaxed text-[#334155]">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Modal for Full Case Study / Author Profile */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeModal === 'case-study'
              ? 'Full Spice Hut Leyton case study'
              : 'Abdullah Shoaib full author profile'
          }
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1E2E]/60 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#DCE3EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-[#E2E8EE] px-6 py-4 flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-[#0F1E2E]">
                {activeModal === 'case-study'
                  ? 'Spice Hut Leyton — Full Case Study'
                  : 'Abdullah Shoaib — Author Profile'}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveModal(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#475569] hover:text-[#0F1E2E] hover:bg-[#F1F5F8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeModal === 'case-study' ? (
              <div className="p-6 space-y-5 text-sm leading-relaxed text-[#334155]">
                <p>
                  <strong className="text-[#0F1E2E]">Client:</strong> Spice Hut Leyton (Restaurant,
                  East London)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-[#E2E8EE] py-4">
                  <div>
                    <p className="text-xs text-[#556476]">Previous energy spend</p>
                    <p className="font-mono text-lg font-semibold text-[#0F1E2E] tabular-nums">
                      &gt; £25,000/yr
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#556476]">New energy spend</p>
                    <p className="font-mono text-lg font-semibold text-[#0D7A67] tabular-nums">
                      ~£18,000/yr
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#556476]">Combined total saving</p>
                    <p className="font-mono text-lg font-semibold text-[#095F50] tabular-nums">
                      &gt; £10,000/yr
                    </p>
                  </div>
                </div>
                <p>
                  Spice Hut Leyton had been operating on existing gas and electricity contracts
                  without regularly checking whether the rates remained competitive. Its annual
                  energy expenditure had reached more than £25,000.
                </p>
                <p>
                  Energy Solutions reviewed the restaurant&apos;s existing energy contracts,
                  examined its consumption and compared available supplier quotations. Following the
                  review and switch to better-value energy agreements, its annual energy costs
                  reduced to approximately £18,000 — an annual energy saving of more than £7,000.
                </p>
                <p>
                  The wider review also covered the restaurant&apos;s card payment arrangements,
                  producing a further £3,240 in annual payment savings, bringing combined annual
                  savings to more than £10,000.
                </p>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F1E2E] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      onCompareClick();
                    }}
                    className="px-5 py-2 text-sm font-semibold text-white bg-[#0D7A67] hover:bg-[#095F50] rounded-lg cursor-pointer"
                  >
                    Compare Your Rates
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 space-y-4 text-sm leading-relaxed text-[#334155]">
                <div className="flex items-center gap-4 pb-2 border-b border-[#EDF2F6]">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#DCE5EB] shrink-0">
                    {!founderImgError ? (
                      <img
                        src={LONDON_IMAGES.founderPortrait}
                        alt="Abdullah Shoaib"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#0D7A67]">
                        <User className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#0F1E2E]">Abdullah Shoaib</p>
                    <p className="text-xs text-[#556476]">
                      Founder &amp; CEO, Energy Solutions · Established 2016
                    </p>
                  </div>
                </div>
                <p>
                  Abdullah Shoaib is the Founder and CEO of Energy Solutions, established in 2016.
                  His experience covers UK commercial electricity and gas procurement, energy
                  tariffs, supplier relationships, metering and contract management.
                </p>
                <p>
                  Through his work with UK businesses, Abdullah focuses on helping business owners
                  understand their energy costs, compare supplier offers and make informed decisions
                  about commercial energy contracts.
                </p>
                <p>
                  His approach is straightforward: understand the business&apos;s actual
                  requirements, compare the available options and explain the costs before
                  recommending a contract.
                </p>
                <p className="text-xs text-[#556476] pt-2 border-t border-[#EDF2F6]">
                  London Office: Suite 215, Nile Business Centre, 56-60 Nelson Street, London E1
                  2DE · Tel: 0330 135 8266
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
