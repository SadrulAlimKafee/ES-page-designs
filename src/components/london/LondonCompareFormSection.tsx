import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, FileUp, MapPin, Phone, X } from 'lucide-react';
import { TOP_10_LONDON_SUPPLIERS } from '../../data/londonPageContent';
import { IMAGE_ASSETS } from '../../data/pageContent';

interface LondonCompareFormSectionProps {
  preferredSupplier: string | null;
}

interface CompareFormState {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  postcode: string;
  energyType: 'electricity' | 'gas' | 'both';
  supplier: string;
  mpanOrNotes: string;
}

interface CompareFormErrors {
  businessName?: string;
  contactName?: string;
  email?: string;
  postcode?: string;
  phone?: string;
}

const INITIAL_STATE: CompareFormState = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  postcode: '',
  energyType: 'both',
  supplier: '',
  mpanOrNotes: '',
};

export function LondonCompareFormSection({
  preferredSupplier,
}: LondonCompareFormSectionProps) {
  const [form, setForm] = useState<CompareFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<CompareFormErrors>({});
  const [fileName, setFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bgError, setBgError] = useState(false);

  useEffect(() => {
    if (preferredSupplier) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        supplier: preferredSupplier,
        mpanOrNotes: prev.mpanOrNotes || `Requested quote comparison including ${preferredSupplier}.`,
      }));
    }
  }, [preferredSupplier]);

  const validate = (): CompareFormErrors => {
    const next: CompareFormErrors = {};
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
    const pc = form.postcode.trim();
    if (!pc || pc.length < 4) {
      next.postcode = 'Please enter your business postcode.';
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
    setForm(INITIAL_STATE);
    setErrors({});
    setFileName('');
    setSubmitted(false);
  };

  return (
    <section
      id="compare-form"
      className="relative overflow-hidden bg-[#0F1E2E] text-white py-18 sm:py-24"
    >
      {!bgError && (
        <img
          src={IMAGE_ASSETS.commercialDusk}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0F1E2E]/96 via-[#0F1E2E]/90 to-[#0F1E2E]/84"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Compare Business Energy Prices in London
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#D8E2EC]">
              <p>
                Don&apos;t rely on your existing supplier&apos;s renewal price without checking what
                else is available.
              </p>
              <p>
                Energy Solutions helps London businesses compare commercial electricity and gas
                quotations from its network of UK energy suppliers, understand the total contract
                cost and choose a suitable energy deal.
              </p>
              <p>
                Send us your latest business energy bill or request a free comparison. Our team will
                review your requirements and explain the available options without pressure to
                switch.
              </p>
              <p className="font-semibold text-white">
                Request your London business energy comparison today.
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 space-y-3">
              <a
                href="tel:03301358266"
                className="inline-flex items-center gap-2.5 text-base font-mono font-medium text-white hover:text-[#5CE1C7] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#5CE1C7]" aria-hidden="true" />
                Call 0330 135 8266
              </a>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B8C7D6] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#8FA8BF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  London Office: Suite 215, Nile Business Centre, 56–60 Nelson Street, London E1
                  2DE.
                </span>
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#0F172A] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
              {submitted ? (
                <div className="py-6 space-y-5 text-center sm:text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EBF5F3] text-[#0D7A67]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#0F1E2E]">
                      London energy comparison prepared for {form.businessName}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Thank you, {form.contactName}. Your request for a{' '}
                      {form.energyType === 'both' ? 'electricity and gas' : form.energyType}{' '}
                      comparison at postcode{' '}
                      <strong className="font-mono text-[#0F1E2E]">
                        {form.postcode.toUpperCase()}
                      </strong>{' '}
                      is ready
                      {form.supplier ? ` (preferred/current supplier: ${form.supplier})` : ''}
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
                      Compare London business energy prices
                    </h3>
                    <p className="text-sm text-[#556476]">
                      No obligation. Transparent brokerage commission disclosed upfront.
                    </p>
                  </div>

                  {preferredSupplier && (
                    <div className="bg-[#EBF5F3] border border-[#0D7A67]/25 rounded-lg px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-[#095F50]">
                      <span>
                        Selected supplier to compare: <strong>{preferredSupplier}</strong>
                      </span>
                      <span>Across 30+ UK suppliers</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="london-business"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Business name *
                      </label>
                      <input
                        id="london-business"
                        type="text"
                        required
                        value={form.businessName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, businessName: e.target.value }));
                          if (errors.businessName) {
                            setErrors((prev) => ({ ...prev, businessName: undefined }));
                          }
                        }}
                        placeholder="e.g. Spice Hut Leyton"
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
                        htmlFor="london-name"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Your name *
                      </label>
                      <input
                        id="london-name"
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
                        htmlFor="london-email"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Work email *
                      </label>
                      <input
                        id="london-email"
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
                        htmlFor="london-phone"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Phone number (optional)
                      </label>
                      <input
                        id="london-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="0330 135 8266"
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
                        htmlFor="london-postcode"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        London business postcode *
                      </label>
                      <input
                        id="london-postcode"
                        type="text"
                        required
                        value={form.postcode}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, postcode: e.target.value }));
                          if (errors.postcode) {
                            setErrors((prev) => ({ ...prev, postcode: undefined }));
                          }
                        }}
                        placeholder="e.g. E1 2DE"
                        className={`w-full h-11 px-3.5 font-mono uppercase text-sm text-[#0F1E2E] bg-[#F8FAFC] border rounded-lg focus:outline-none focus:bg-white focus:ring-2 transition-colors ${
                          errors.postcode
                            ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/15'
                            : 'border-[#CBD5E1] focus:border-[#0D7A67] focus:ring-[#0D7A67]/15'
                        }`}
                      />
                      {errors.postcode && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.postcode}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="london-energy-type"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Energy type
                      </label>
                      <select
                        id="london-energy-type"
                        value={form.energyType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            energyType: e.target.value as CompareFormState['energyType'],
                          }))
                        }
                        className="w-full h-11 px-3 text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 transition-colors"
                      >
                        <option value="both">Electricity &amp; Gas</option>
                        <option value="electricity">Electricity only</option>
                        <option value="gas">Gas only</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="london-supplier"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        Current or preferred supplier (optional)
                      </label>
                      <select
                        id="london-supplier"
                        value={form.supplier}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, supplier: e.target.value }))
                        }
                        className="w-full h-11 px-3 text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 transition-colors"
                      >
                        <option value="">Select supplier (optional)</option>
                        {TOP_10_LONDON_SUPPLIERS.map((name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                        <option value="BG lite">BG lite</option>
                        <option value="Other supplier">Other supplier</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="london-mpan"
                        className="block text-xs font-semibold text-[#334155] mb-1.5"
                      >
                        MPAN / MPRN or notes (optional)
                      </label>
                      <input
                        id="london-mpan"
                        type="text"
                        value={form.mpanOrNotes}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, mpanOrNotes: e.target.value }))
                        }
                        placeholder="Meter reference or renewal date"
                        className="w-full h-11 px-3.5 text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Optional Bill Upload */}
                  <div>
                    <span className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Latest business energy bill (optional — PDF, JPG, PNG)
                    </span>
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#F8FAFC] border border-dashed border-[#CBD5E1] rounded-lg">
                      <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0D7A67] hover:text-[#095F50] cursor-pointer min-w-0">
                        <FileUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {fileName || 'Attach latest bill for an accurate quotation'}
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
                      Request My Comparison
                    </button>
                    <p className="text-xs text-[#64748B]">
                      Free comparison · No pressure to switch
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
