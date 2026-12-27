import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, FileUp, X } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/pageContent';
import type { CalculatorPrefill } from '../types/calculator';

interface ReviewCtaSectionProps {
  prefill: CalculatorPrefill | null;
}

interface FormState {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  fuelType: 'electricity' | 'gas' | 'both';
  estimatedAnnualSpend: string;
  notes: string;
}

interface FormErrors {
  businessName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
}

const INITIAL_FORM: FormState = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  fuelType: 'electricity',
  estimatedAnnualSpend: '',
  notes: '',
};

export function ReviewCtaSection({ prefill }: ReviewCtaSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [fileName, setFileName] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [bgError, setBgError] = useState(false);

  useEffect(() => {
    if (prefill) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        fuelType: prefill.fuelType,
        estimatedAnnualSpend:
          prefill.estimatedAnnualSpend > 0
            ? String(Math.round(prefill.estimatedAnnualSpend))
            : prev.estimatedAnnualSpend,
        notes: prefill.annualKwh
          ? `Estimated ${prefill.annualKwh.toLocaleString('en-GB')} kWh/yr (${prefill.includesVatNote})`
          : prev.notes,
      }));
    }
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.businessName.trim()) {
      next.businessName = 'Please enter your business name.';
    }
    if (!form.contactName.trim()) {
      next.contactName = 'Please enter your name.';
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid work email address.';
    }
    const phoneTrimmed = form.phone.trim();
    if (phoneTrimmed && !/^[0-9+\s()-]{7,20}$/.test(phoneTrimmed)) {
      next.phone = 'Please enter a valid UK phone number.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : '');
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setFileName('');
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="review"
      className="relative overflow-hidden bg-[#0F1E2E] text-white py-18 sm:py-24"
    >
      {/* Atmospheric UK commercial dusk backdrop with measured scrim */}
      {!bgError && (
        <img
          src={IMAGE_ASSETS.commercialDusk}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0F1E2E]/96 via-[#0F1E2E]/90 to-[#0F1E2E]/84"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Conversion Copy */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Review Your Business Energy Costs With Energy Solutions
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#D8E2EC]">
              <p>
                Now you know your estimated annual energy costs, are your electricity and gas rates
                competitive?
              </p>
              <p>
                Energy Solutions can help you review your existing energy arrangements and explore
                your tariff options.
              </p>
              <p className="text-white font-medium">
                Have your latest business energy bill ready? Send it to our team for a free,
                no-obligation review of your electricity or gas rates.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#B8C7D6]">
              <span>Free tariff review</span>
              <span aria-hidden="true">·</span>
              <span>No obligation</span>
              <span aria-hidden="true">·</span>
              <span>Electricity &amp; gas</span>
            </div>
          </div>

          {/* Right Validated Review Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#0F172A] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
              {submitted ? (
                <div className="py-6 space-y-5 text-center sm:text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EBF5F3] text-[#0D7A67]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#0F1E2E]">
                      Review request prepared for {form.businessName}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Thank you, {form.contactName}. Your details for a free, no-obligation{' '}
                      {form.fuelType === 'both' ? 'electricity and gas' : form.fuelType} tariff
                      review are ready
                      {form.estimatedAnnualSpend
                        ? ` (estimated annual spend: £${Number(form.estimatedAnnualSpend).toLocaleString('en-GB')})`
                        : ''}
                      {fileName ? ` with "${fileName}" attached.` : '.'}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Confirmation contact: {form.email}
                      {form.phone ? ` · ${form.phone}` : ''}
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0F1E2E] bg-[#F1F5F8] hover:bg-[#E2E8EE] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F1E2E]">
                      Request your free energy bill review
                    </h3>
                    <p className="text-sm text-[#556476]">
                      Share your estimated spend or attach a recent invoice for a tailored rate check.
                    </p>
                  </div>

                  {prefill && (
                    <div className="bg-[#EBF5F3] border border-[#0D7A67]/25 rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#095F50]">
                      <span>
                        Imported calculator estimate:{' '}
                        <strong className="font-mono font-semibold tabular-nums">
                          £{Math.round(prefill.estimatedAnnualSpend).toLocaleString('en-GB')}/yr
                        </strong>{' '}
                        (£{prefill.estimatedMonthlySpend.toFixed(2)}/mo)
                      </span>
                      <span className="capitalize">{prefill.fuelType === 'both' ? 'Electricity & Gas' : prefill.fuelType}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="review-business"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Business name *
                      </label>
                      <input
                        id="review-business"
                        type="text"
                        required
                        value={form.businessName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, businessName: e.target.value }));
                          if (errors.businessName) {
                            setErrors((prev) => ({ ...prev, businessName: undefined }));
                          }
                        }}
                        placeholder="e.g. Oakwood Bakery Ltd"
                        className={`w-full h-11 px-3.5 text-sm text-[#0F1E2E] bg-[#F8FAFC] border rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-colors ${
                          errors.businessName
                            ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                            : 'border-[#CBD5E1] focus:border-[#0D7A67] focus:ring-[#0D7A67]/15'
                        }`}
                      />
                      {errors.businessName && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-name"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Your name *
                      </label>
                      <input
                        id="review-name"
                        type="text"
                        required
                        value={form.contactName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, contactName: e.target.value }));
                          if (errors.contactName) {
                            setErrors((prev) => ({ ...prev, contactName: undefined }));
                          }
                        }}
                        placeholder="Full name"
                        className={`w-full h-11 px-3.5 text-sm text-[#0F1E2E] bg-[#F8FAFC] border rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-colors ${
                          errors.contactName
                            ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                            : 'border-[#CBD5E1] focus:border-[#0D7A67] focus:ring-[#0D7A67]/15'
                        }`}
                      />
                      {errors.contactName && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.contactName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-email"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Work email *
                      </label>
                      <input
                        id="review-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="you@company.co.uk"
                        className={`w-full h-11 px-3.5 text-sm text-[#0F1E2E] bg-[#F8FAFC] border rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-colors ${
                          errors.email
                            ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                            : 'border-[#CBD5E1] focus:border-[#0D7A67] focus:ring-[#0D7A67]/15'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-phone"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Phone number (optional)
                      </label>
                      <input
                        id="review-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="020 7946 0000"
                        className={`w-full h-11 px-3.5 text-sm text-[#0F1E2E] bg-[#F8FAFC] border rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-colors ${
                          errors.phone
                            ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                            : 'border-[#CBD5E1] focus:border-[#0D7A67] focus:ring-[#0D7A67]/15'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-fuel"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Energy type
                      </label>
                      <select
                        id="review-fuel"
                        value={form.fuelType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            fuelType: e.target.value as FormState['fuelType'],
                          }))
                        }
                        className="w-full h-11 px-3 text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 transition-colors"
                      >
                        <option value="electricity">Electricity</option>
                        <option value="gas">Gas</option>
                        <option value="both">Electricity &amp; Gas</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="review-spend"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Estimated annual spend (£)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-[#556476] pointer-events-none">
                          £
                        </span>
                        <input
                          id="review-spend"
                          type="number"
                          min="0"
                          step="10"
                          value={form.estimatedAnnualSpend}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              estimatedAnnualSpend: e.target.value,
                            }))
                          }
                          placeholder="2838"
                          className="w-full h-11 pl-8 pr-3.5 font-mono text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Optional Bill Upload */}
                  <div>
                    <span className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Latest energy bill (optional — PDF, JPG, PNG)
                    </span>
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#F8FAFC] border border-dashed border-[#CBD5E1] rounded-lg">
                      <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0D7A67] hover:text-[#095F50] cursor-pointer min-w-0">
                        <FileUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {fileName || 'Attach recent bill for a detailed review'}
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      {fileName && (
                        <button
                          type="button"
                          onClick={() => setFileName('')}
                          aria-label="Remove attached file"
                          className="p-1 text-[#556476] hover:text-[#0F1E2E] cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#0D7A67] hover:bg-[#095F50] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] focus-visible:ring-offset-2"
                    >
                      Send for Free Review
                    </button>
                    <p className="text-xs text-[#64748B]">
                      Free, no-obligation check of your current rates.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
