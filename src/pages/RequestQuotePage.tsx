import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import { SITE_INFO } from '../data/charterData';
import { ALL_AIRCRAFT_CLASSES } from '../data/cancharterPages';
import {
  buildMailtoHref,
  validateQuoteForm,
  type QuoteFormValues,
  type QuoteValidationErrors,
} from '../utils/scrollStory';
import {
  ScrollParallaxCard,
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
  SubpageScrollHero,
} from '../components/ScrollMotionPrimitives';

interface RequestQuotePageProps {
  values: QuoteFormValues;
  onChangeValues: (next: QuoteFormValues) => void;
}

export function RequestQuotePage({ values, onChangeValues }: RequestQuotePageProps) {
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof QuoteFormValues, val: string) => {
    setSubmitted(false);
    onChangeValues({ ...values, [field]: val });
    if (field === 'phone' || field === 'email') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errs = validateQuoteForm(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="Custom-Made Flights"
        kickerRight="OPC #703045"
        eyebrow="Turn-Key Charter Quotation · OPC #703045"
        title="Aircraft Charter Request Form"
        description="Tell us exactly where you want to be and we will verify which of the over 6,300 airports in North America (around 5,200 in the U.S. and over 1,000 in Canada) will best serve your itinerary. You will not see static prices because every charter is tailored to your mission."
        startFrame={0}
        endFrame={68}
        nextSectionId="request-form-stage"
      />

      <section
        id="request-form-stage"
        className="midnight-fleet-stage overflow-hidden border-t border-white/15 py-16 text-white md:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-white/20" className="mb-12" />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <ScrollParallaxCard
              depthX={-20}
              depthY={22}
              className="space-y-6 lg:col-span-4"
            >
              <div className="card-glass-dark p-7">
                <ScrollRevealText
                  as="h2"
                  text="Direct Flight Desk"
                  startAt={0.05}
                  endAt={0.32}
                  dimOpacity={0.25}
                  risePx={5}
                  className="font-display text-2xl font-semibold text-white"
                />
                <ScrollRevealText
                  as="p"
                  text="Prefer to speak directly with a broker? Reach our Dorval office anytime."
                  startAt={0.08}
                  endAt={0.38}
                  dimOpacity={0.28}
                  risePx={3}
                  className="mt-2 text-sm leading-relaxed text-white/85"
                />

                <div className="mt-6 space-y-3 text-sm">
                  <ScrollStaggerElement index={0} total={3} startAt={0.08} endAt={0.38} risePx={12}>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#70BFFF]"
                    >
                      <Phone className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                      <span className="font-mono-tech tabular-nums">
                        Montreal: {SITE_INFO.phoneDisplay}
                      </span>
                    </a>
                  </ScrollStaggerElement>
                  <ScrollStaggerElement index={1} total={3} startAt={0.08} endAt={0.38} risePx={12}>
                    <a
                      href={SITE_INFO.tollFreeHref}
                      className="flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#70BFFF]"
                    >
                      <Phone className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                      <span className="font-mono-tech tabular-nums">
                        Toll-free: {SITE_INFO.tollFreeDisplay}
                      </span>
                    </a>
                  </ScrollStaggerElement>
                  <ScrollStaggerElement index={2} total={3} startAt={0.08} endAt={0.38} risePx={12}>
                    <a
                      href={SITE_INFO.emailHref}
                      className="flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#70BFFF]"
                    >
                      <Mail className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                      <span>{SITE_INFO.email}</span>
                    </a>
                  </ScrollStaggerElement>
                </div>

                <div className="mt-6 pt-4">
                  <a
                    href={SITE_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass-light inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium"
                  >
                    <MapPin className="h-4 w-4 text-[#CC4C26]" aria-hidden="true" />
                    <span>Open Google Maps Directions</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ScrollParallaxCard>

            <ScrollParallaxCard
              depthX={20}
              depthY={-18}
              className="card-glass-dark p-7 sm:p-10 lg:col-span-8"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <ScrollRevealText
                  as="h2"
                  text="Contact Details"
                  startAt={0.05}
                  endAt={0.32}
                  dimOpacity={0.25}
                  risePx={4}
                  className="font-display text-xl font-semibold text-white"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rq-name" className="block text-sm font-medium text-white/90">
                      Name
                    </label>
                    <input
                      id="rq-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="First and last name"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-company" className="block text-sm font-medium text-white/90">
                      Company
                    </label>
                    <input
                      id="rq-company"
                      type="text"
                      value={values.company || ''}
                      onChange={(e) => updateField('company', e.target.value)}
                      placeholder="Organization (optional)"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-email" className="block text-sm font-medium text-white/90">
                      Email *
                    </label>
                    <input
                      id="rq-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@company.com"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#ff8668]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rq-phone" className="block text-sm font-medium text-white/90">
                      Phone *
                    </label>
                    <input
                      id="rq-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="514-538-6226"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#ff8668]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <ScrollRuleDivider colorClass="bg-white/20" />
                <ScrollRevealText
                  as="h2"
                  text="Departure & Return Details"
                  startAt={0.05}
                  endAt={0.32}
                  dimOpacity={0.25}
                  risePx={4}
                  className="font-display text-xl font-semibold text-white"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rq-from" className="block text-sm font-medium text-white/90">
                      Depart From
                    </label>
                    <input
                      id="rq-from"
                      type="text"
                      value={values.from}
                      onChange={(e) => updateField('from', e.target.value)}
                      placeholder="City or airport"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-to" className="block text-sm font-medium text-white/90">
                      Arrive To
                    </label>
                    <input
                      id="rq-to"
                      type="text"
                      value={values.to}
                      onChange={(e) => updateField('to', e.target.value)}
                      placeholder="Destination city or airport"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-dep-date" className="block text-sm font-medium text-white/90">
                      Departure Date
                    </label>
                    <input
                      id="rq-dep-date"
                      type="date"
                      value={values.departureDate || ''}
                      onChange={(e) => updateField('departureDate', e.target.value)}
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-ret-date" className="block text-sm font-medium text-white/90">
                      Return Date (optional)
                    </label>
                    <input
                      id="rq-ret-date"
                      type="date"
                      value={values.returnDate || ''}
                      onChange={(e) => updateField('returnDate', e.target.value)}
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-pax" className="block text-sm font-medium text-white/90">
                      Number of Passengers
                    </label>
                    <input
                      id="rq-pax"
                      type="number"
                      min="1"
                      value={values.passengers || ''}
                      onChange={(e) => updateField('passengers', e.target.value)}
                      placeholder="e.g. 6"
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rq-aircraft" className="block text-sm font-medium text-white/90">
                      Aircraft Category
                    </label>
                    <select
                      id="rq-aircraft"
                      value={values.aircraft}
                      onChange={(e) => updateField('aircraft', e.target.value)}
                      className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                    >
                      <option value="" className="bg-[#030A1D] text-white">
                        Broker recommendation
                      </option>
                      {ALL_AIRCRAFT_CLASSES.map((item) => (
                        <option
                          key={item.id}
                          value={item.shortLabel}
                          className="bg-[#030A1D] text-white"
                        >
                          {item.shortLabel} ({item.capacitySummary})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="rq-notes" className="block text-sm font-medium text-white/90">
                    Baggage, Equipment &amp; Additional Notes
                  </label>
                  <textarea
                    id="rq-notes"
                    rows={3}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Golf bags, skis, cargo equipment, or preferred departure times"
                    className="input-navy mt-2 w-full px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="btn-primary-sky inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 text-sm cursor-pointer"
                  >
                    Prepare Charter Request
                  </button>
                  <a
                    href={SITE_INFO.officialLinks.requestQuote}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white"
                  >
                    <span>Open Original Web Form</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-[6px] border border-[#38A3E8]/40 bg-[#030A1D]/85 p-5 text-sm text-white"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#70BFFF]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        Charter request prepared for {values.email}
                      </p>
                      <p className="mt-1 text-white/75">
                        Dispatch directly to{' '}
                        <a
                          href={buildMailtoHref(values)}
                          className="font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white"
                        >
                          {SITE_INFO.email}
                        </a>{' '}
                        or call {SITE_INFO.tollFreeDisplay}.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </ScrollParallaxCard>
          </div>
        </div>
      </section>
    </div>
  );
}
