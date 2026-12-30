import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { FLEET_CATEGORIES, SITE_INFO } from '../data/charterData';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  buildMailtoHref,
  computeScrollStageTransform,
  validateQuoteForm,
  type QuoteFormValues,
  type QuoteValidationErrors,
} from '../utils/scrollStory';
import { ScrollRevealText, ScrollRuleDivider, ScrollStaggerElement } from './ScrollMotionPrimitives';

interface OfficeAndQuoteSectionProps {
  values: QuoteFormValues;
  onChangeValues: (next: QuoteFormValues) => void;
}

export function OfficeAndQuoteSection({
  values,
  onChangeValues,
}: OfficeAndQuoteSectionProps) {
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const leftMotion = computeScrollStageTransform(
    progress,
    { depthX: -22, depthY: 22, fadeInEnd: 0.1 },
    reducedMotion
  );
  const rightMotion = computeScrollStageTransform(
    progress,
    { depthX: 22, depthY: -18, fadeInEnd: 0.1 },
    reducedMotion
  );

  const updateField = (field: keyof QuoteFormValues, value: string) => {
    setSubmitted(false);
    onChangeValues({ ...values, [field]: value });
    if (field === 'phone' || field === 'email') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuoteForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="office"
      ref={sectionRef}
      aria-label="CanCharter Dorval Office and Charter Quote Request"
      className="relative overflow-hidden border-t border-white/10 bg-[#030A1D] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <ScrollRuleDivider colorClass="bg-white/20" className="mb-12" />
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Bureau / Office & Google Maps Directions */}
          <div
            className="parallax-layer flex flex-col justify-between lg:col-span-5"
            style={{
              transform: `translate3d(${leftMotion.translateX * 0.45}px, ${leftMotion.translateY * 0.5}px, 0)`,
              opacity: leftMotion.opacity,
            }}
          >
            <div>
              <p className="font-mono-tech text-xs text-[#70BFFF]">
                Dorval Flight Desk
              </p>
              <ScrollRevealText
                as="h2"
                text="Bureau and Flight Operations"
                progress={progress}
                startAt={0.08}
                endAt={0.36}
                dimOpacity={0.22}
                risePx={6}
                className="mt-2 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl"
              />
              <ScrollRevealText
                as="p"
                text="For a free quote, reach our Dorval charter brokerage team directly by phone, email, or the aircraft charter request form."
                progress={progress}
                startAt={0.12}
                endAt={0.44}
                dimOpacity={0.26}
                risePx={4}
                className="mt-4 text-base leading-relaxed text-white/85"
              />

              <ScrollStaggerElement index={0} total={1} progress={progress} startAt={0.16} endAt={0.46} risePx={18}>
                <div className="card-glass-dark mt-8 p-7">
                  <h3 className="font-display text-xl font-semibold text-white">
                    CanCharter Aviation Inc
                  </h3>
                  <p className="font-mono-tech mt-1 text-xs text-[#70BFFF]">
                    Quebec Licensee — OPC Permit {SITE_INFO.opcPermitNumber}
                  </p>

                  <address className="mt-5 not-italic text-sm leading-relaxed text-white/80">
                    {SITE_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  <div className="mt-6 flex flex-col gap-3 text-sm">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#70BFFF]"
                    >
                      <Phone className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                      <span className="font-mono-tech tabular-nums">Tel: {SITE_INFO.phoneDisplay}</span>
                    </a>

                    <a
                      href={SITE_INFO.tollFreeHref}
                      className="inline-flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#70BFFF]"
                    >
                      <Phone className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                      <span className="font-mono-tech tabular-nums">
                        Toll-free: {SITE_INFO.tollFreeDisplay}
                      </span>
                    </a>

                    <a
                      href={SITE_INFO.emailHref}
                      className="inline-flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#70BFFF]"
                    >
                      <Mail className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                      <span>{SITE_INFO.email}</span>
                    </a>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={SITE_INFO.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="google-maps-directions-link"
                      className="btn-glass-light inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0"
                    >
                      <MapPin className="h-4 w-4 text-[#CC4C26]" aria-hidden="true" />
                      <span>Open Google Maps Directions</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={SITE_INFO.officialLinks.requestQuote}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-white/15 bg-[#030A1D]/70 px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                    >
                      <span>Official Portal Form</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ScrollStaggerElement>
            </div>
          </div>

          {/* Right Column: Validated Aircraft Charter Request Form */}
          <div
            id="quote"
            className="parallax-layer card-glass-dark p-7 sm:p-10 lg:col-span-7"
            style={{
              transform: `translate3d(${rightMotion.translateX * 0.45}px, ${rightMotion.translateY * 0.5}px, 0)`,
              opacity: rightMotion.opacity,
            }}
          >
            <ScrollRevealText
              as="h2"
              text="Aircraft Charter Request Form"
              progress={progress}
              startAt={0.08}
              endAt={0.36}
              dimOpacity={0.22}
              risePx={5}
              className="font-display text-2xl font-semibold text-white sm:text-3xl"
            />
            <ScrollRevealText
              as="p"
              text="Share your departure, destination, and contact details for a custom-made flight quote."
              progress={progress}
              startAt={0.12}
              endAt={0.44}
              dimOpacity={0.28}
              risePx={4}
              className="mt-2 text-sm leading-relaxed text-white/85"
            />

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-medium text-white/90"
                  >
                    Name
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Full name"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-medium text-white/90"
                  >
                    Phone *
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="514-538-6226"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                  {errors.phone && (
                    <p
                      id="quote-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#ff8668]"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-sm font-medium text-white/90"
                  >
                    Email *
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'quote-email-error' : undefined}
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                  {errors.email && (
                    <p
                      id="quote-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#ff8668]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-aircraft"
                    className="block text-sm font-medium text-white/90"
                  >
                    Preferred Aircraft Category
                  </label>
                  <select
                    id="quote-aircraft"
                    name="aircraft"
                    value={values.aircraft}
                    onChange={(e) => updateField('aircraft', e.target.value)}
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  >
                    <option value="" className="bg-[#030A1D] text-white">
                      Broker recommendation
                    </option>
                    {FLEET_CATEGORIES.map((item) => (
                      <option
                        key={item.id}
                        value={item.shortLabel}
                        className="bg-[#030A1D] text-white"
                      >
                        {item.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-from"
                    className="block text-sm font-medium text-white/90"
                  >
                    Departure City or Airport
                  </label>
                  <input
                    id="quote-from"
                    name="from"
                    type="text"
                    value={values.from}
                    onChange={(e) => updateField('from', e.target.value)}
                    placeholder="Montreal (Dorval)"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-to"
                    className="block text-sm font-medium text-white/90"
                  >
                    Destination City or Airport
                  </label>
                  <input
                    id="quote-to"
                    name="to"
                    type="text"
                    value={values.to}
                    onChange={(e) => updateField('to', e.target.value)}
                    placeholder="Where would you like to go"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-sm font-medium text-white/90"
                >
                  Flight Dates, Passenger Count &amp; Notes
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows={3}
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Preferred dates, passengers, luggage, or crew rotation details"
                  className="input-navy mt-2 w-full px-4 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="btn-primary-sky inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Prepare Charter Quote Request
                </button>

                <a
                  href={buildMailtoHref(values)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Open directly in Email</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {submitted && (
                <div
                  role="status"
                  data-testid="quote-confirmation"
                  className="mt-4 flex items-start gap-3 rounded-[6px] border border-[#38A3E8]/40 bg-[#030A1D]/85 p-5 text-sm text-white"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#70BFFF]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      Charter summary prepared for {values.email}
                    </p>
                    <p className="mt-1 text-white/75">
                      Send your pre-filled itinerary directly to{' '}
                      <a
                        href={buildMailtoHref(values)}
                        className="font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white"
                      >
                        {SITE_INFO.email}
                      </a>{' '}
                      or call our flight desk at{' '}
                      <a
                        href={SITE_INFO.tollFreeHref}
                        className="font-medium text-white underline underline-offset-4"
                      >
                        {SITE_INFO.tollFreeDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
