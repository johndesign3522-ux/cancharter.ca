import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SITE_INFO } from '../data/charterData';
import { BROKER_DISCLAIMER_COPY, type PageRoute } from '../data/cancharterPages';
import { BoardingPassDualBand } from '../components/MotionTransitions';
import {
  ScrollParallaxCard,
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
  SubpageScrollHero,
} from '../components/ScrollMotionPrimitives';

interface AgencyRegistrationPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function TravelAgencyRegistrationPage({
  onNavigate,
}: AgencyRegistrationPageProps) {
  const [adminName, setAdminName] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agencyName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your travel agency name and a valid agency email address');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="Agency Portal"
        kickerRight="OPC #703045"
        eyebrow="Agency Partner Portal"
        title="Travel Agency Registration Page"
        description="Register your travel agency to receive exclusive offers and establish a travel agency profile for commissionable aircraft charter bookings."
        startFrame={24}
        endFrame={74}
        nextSectionId="agency-registration-form"
      />

      <section
        id="agency-registration-form"
        className="midnight-fleet-stage overflow-hidden border-t border-white/15 py-16 text-white md:py-24"
      >
        <div className="mx-auto max-w-[960px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-white/20" className="mb-10" />
          <ScrollParallaxCard depthY={24} className="card-glass-dark p-8 md:p-12">
            <ScrollRevealText
              as="h2"
              text="Agency Partner Onboarding"
              startAt={0.05}
              endAt={0.32}
              dimOpacity={0.25}
              risePx={5}
              className="mb-6 font-display text-2xl font-semibold text-white"
            />
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ag-name" className="block text-sm font-medium text-white/90">
                    Agency Full Name *
                  </label>
                  <input
                    id="ag-name"
                    type="text"
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    placeholder="Travel agency legal name"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ag-admin" className="block text-sm font-medium text-white/90">
                    Main Administrative Contact
                  </label>
                  <input
                    id="ag-admin"
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    placeholder="First and last name"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ag-email" className="block text-sm font-medium text-white/90">
                    Email *
                  </label>
                  <input
                    id="ag-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="agency@domain.com"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ag-phone" className="block text-sm font-medium text-white/90">
                    Phone
                  </label>
                  <input
                    id="ag-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                    className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ag-city" className="block text-sm font-medium text-white/90">
                  Agency City / Region
                </label>
                <input
                  id="ag-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City, Province/State, Country"
                  className="input-navy mt-2 min-h-[44px] w-full px-4 py-2.5 text-sm"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#ff8668]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="btn-primary-sky inline-flex min-h-[44px] items-center px-6 py-2.5 text-sm cursor-pointer"
                >
                  Prepare Agency Profile
                </button>
                <a
                  href={SITE_INFO.officialLinks.registration}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white"
                >
                  <span>Original Registration Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/brokers-disclaimer')}
                  className="text-sm font-medium text-white/75 hover:text-white cursor-pointer"
                >
                  View Broker&rsquo;s Disclaimer
                </button>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-[6px] border border-[#38A3E8]/40 bg-[#030A1D]/85 p-5 text-sm text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#70BFFF]" aria-hidden="true" />
                  <p>
                    Agency profile prepared for <strong>{agencyName}</strong>. Send
                    credentials to{' '}
                    <a
                      href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                        `Travel Agency Registration: ${agencyName}`
                      )}&body=${encodeURIComponent(
                        `Agency: ${agencyName}\nAdmin Contact: ${adminName}\nEmail: ${email}\nPhone: ${phone}\nCity: ${city}`
                      )}`}
                      className="font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white"
                    >
                      {SITE_INFO.email}
                    </a>{' '}
                    to complete onboarding.
                  </p>
                </div>
              )}
            </form>
          </ScrollParallaxCard>
        </div>
      </section>
    </div>
  );
}

export function BrokersDisclaimerPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="NBAA Standards"
        kickerRight="OPC #703045"
        eyebrow={BROKER_DISCLAIMER_COPY.permit}
        title={BROKER_DISCLAIMER_COPY.title}
        description="CanCharter Aviation Inc. operates as an Agent of the Customer, matching vetted commercial air carriers and administering mandatory Quebec OPC consumer protection."
        startFrame={36}
        endFrame={95}
        nextSectionId="disclaimer-body"
      />

      <section
        id="disclaimer-body"
        className="overflow-hidden bg-[#EEF2F6] py-16 text-[#061830] md:py-24"
      >
        <div className="mx-auto max-w-[960px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mb-10" />
          <ScrollParallaxCard depthY={24} className="card-light-architectural p-8 md:p-12">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#0076BA]" aria-hidden="true" />
              <div className="space-y-5">
                {BROKER_DISCLAIMER_COPY.body.map((para, idx) => (
                  <ScrollStaggerElement
                    key={para}
                    index={idx}
                    total={BROKER_DISCLAIMER_COPY.body.length}
                    startAt={0.05}
                    endAt={0.36}
                    risePx={14}
                  >
                    <ScrollRevealText
                      as="p"
                      text={para}
                      startAt={0.06}
                      endAt={0.38}
                      dimOpacity={0.28}
                      risePx={3}
                      className="text-base leading-relaxed text-[#2C3B50]"
                    />
                  </ScrollStaggerElement>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={SITE_INFO.opcPermitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm"
              >
                <span>Verify OPC Permit {SITE_INFO.opcPermitNumber}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="btn-navy-solid inline-flex min-h-[44px] items-center px-5 py-2.5 text-sm font-medium cursor-pointer"
              >
                Back to About Us
              </button>
            </div>
          </ScrollParallaxCard>
        </div>
      </section>

      <BoardingPassDualBand onNavigate={onNavigate} />
    </div>
  );
}
