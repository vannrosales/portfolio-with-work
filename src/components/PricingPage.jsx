import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Snowflake, Check, ArrowUpRight, Users } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1];

const TIERS = [
  {
    id: 'starter',
    num: '01',
    name: 'Brand & Business Website',
    tagline: 'For businesses, founders, and professionals who want a polished online presence that converts visitors into clients.',
    discount: 20,
    timeline: '1 – 2 weeks',
    pricePHP: 15000,
    priceUSD: 350,
    features: [
      'Custom mobile-friendly brand design',
      'Search-ready setup so clients can find you',
      'Inquiry forms, social links & direct booking',
      'Full launch, domain setup & handover',
    ],
  },
  {
    id: 'fullstack',
    num: '02',
    name: 'Business Web System',
    tagline: 'Complete online platforms, client portals, booking systems, and management dashboards tailored to your operations.',
    discount: 25,
    popular: true,
    timeline: '3 – 6 weeks',
    pricePHP: 45000,
    priceUSD: 1200,
    features: [
      'Staff & client accounts with secure access',
      'Admin dashboard to manage orders, records & data',
      'Automated reports & streamlined daily workflows',
      'Thoroughly tested for reliable daily operations',
    ],
  },
  {
    id: 'custom',
    num: '03',
    name: 'Complete Operations & Mobile Suite',
    tagline: 'End-to-end business software spanning web, mobile, or desktop — built to scale across branches and teams.',
    discount: 30,
    timeline: '6 – 10 weeks',
    pricePHP: 90000,
    priceUSD: 2400,
    features: [
      'Web portal paired with a dedicated mobile or desktop app',
      'Works smoothly even with unstable internet',
      'Multi-branch tracking, billing & executive analytics',
      'Priority post-launch support & team onboarding',
    ],
  },
];

const REFERRAL_STEPS = [
  {
    num: '01',
    title: 'Make the intro',
    body: 'Connect me with a client, startup, or business looking for a website, web app, or mobile system.',
  },
  {
    num: '02',
    title: 'Project kicks off',
    body: 'Once the scope is approved, your referral commission is locked in — 10% to 20% based on project tier.',
  },
  {
    num: '03',
    title: 'Get paid directly',
    body: 'Receive your payout via GCash, bank transfer, or PayPal as soon as the client settles the project.',
  },
];

function formatMoney(amount, currency) {
  if (currency === 'PHP') {
    return `₱${Math.round(amount).toLocaleString('en-US')}`;
  }
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}

export default function PricingPage() {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash === '#pricing';
    }
    return false;
  });
  const [currency, setCurrency] = useState('PHP');
  const [estimatePHP, setEstimatePHP] = useState(45000);
  const [estimateUSD, setEstimateUSD] = useState(1200);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleHashChange = () => {
      if (window.location.hash === '#pricing') {
        setIsOpen(true);
      }
    };

    window.addEventListener('open-pricing-page', handleOpen);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('open-pricing-page', handleOpen);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeAndContact = () => {
    setIsOpen(false);
    if (window.location.hash === '#pricing') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 350);
  };

  const handleClose = () => {
    setIsOpen(false);
    if (window.location.hash === '#pricing') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const activeEstimate = currency === 'PHP' ? estimatePHP : estimateUSD;
  const minCommission = activeEstimate * 0.1;
  const maxCommission = activeEstimate * 0.2;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease }}
          className="fixed inset-0 z-50 bg-bg text-fg overflow-y-auto min-h-screen selection:bg-fg selection:text-bg"
          role="dialog"
          aria-modal="true"
          aria-label="Pricing and Christmas Offers"
        >
          {/* Subtle Architectural Dot-Grid Background */}
          <div
            className="pointer-events-none fixed inset-0 opacity-[0.22] dark:opacity-[0.09]"
            style={{
              backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
            aria-hidden="true"
          />

          {/* Sticky Top Bar */}
          <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
            <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Pricing &amp; Offers
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Currency Switcher */}
                <div className="inline-flex items-center rounded-full border border-line bg-bg p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCurrency('PHP')}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      currency === 'PHP'
                        ? 'bg-fg text-bg font-medium'
                        : 'text-muted hover:text-fg'
                    }`}
                  >
                    PHP ₱
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      currency === 'USD'
                        ? 'bg-fg text-bg font-medium'
                        : 'text-muted hover:text-fg'
                    }`}
                  >
                    USD $
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-line bg-bg hover:border-fg hover:bg-fg hover:text-bg transition-all text-xs font-mono uppercase tracking-widest cursor-pointer"
                >
                  <span className="transition-transform group-hover:-translate-x-0.5">←</span>
                  <span>Back</span>
                </button>
              </div>
            </div>
          </header>

          <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
            {/* PRICING HERO SECTION */}
            <section className="pt-14 sm:pt-20 pb-14 sm:pb-20 border-b border-line">
              {/* Holiday Pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease }}
                className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-line bg-bg/90 text-xs mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <Snowflake className="w-3.5 h-3.5 text-fg" aria-hidden="true" />
                <span className="font-mono uppercase tracking-[0.18em] text-[11px] text-fg">
                  Christmas Promo · Save 20% – 30% on all bookings
                </span>
              </motion.div>

              {/* Editorial Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease }}
                className="font-serif text-[clamp(3rem,10vw,7.25rem)] leading-[0.92] tracking-[-0.035em]"
              >
                Transparent pricing
                <br />
                <span className="text-muted">for software built</span> <em>to last.</em>
              </motion.h1>

              {/* Hero Bottom Row */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.22, ease }}
                className="mt-10 grid gap-8 md:grid-cols-[1.3fr_1fr] items-end"
              >
                <p className="text-muted text-base sm:text-lg max-w-xl leading-relaxed">
                  Clear, fixed-scope packages built around your business goals — faster turnaround,
                  zero hidden fees, and reliable delivery from day one. Book this Christmas season
                  to lock in <span className="text-fg font-medium">20%–30% off</span>.
                </p>

                <div className="flex flex-wrap md:justify-end gap-3">
                  <a
                    href="#pricing-tiers"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-fg bg-fg text-bg hover:bg-transparent hover:text-fg transition-all font-serif italic text-xl leading-none"
                  >
                    <span>Explore packages</span>
                    <span className="not-italic font-sans text-sm">↓</span>
                  </a>
                  <a
                    href="#referral-program"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line bg-bg hover:border-fg transition-all font-serif italic text-xl leading-none text-fg"
                  >
                    <span>Earn 10–20% referral</span>
                    <span className="not-italic font-sans text-sm">↓</span>
                  </a>
                </div>
              </motion.div>
            </section>

            {/* PRICING TIERS GRID */}
            <section id="pricing-tiers" className="py-16 sm:py-24 scroll-mt-20">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    01 · Packages
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl mt-1">
                    Christmas <em>rates.</em>
                  </h2>
                </div>
                <p className="text-xs font-mono text-muted">
                  All prices reflect the seasonal 20%–30% discount applied.
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {TIERS.map((tier, idx) => {
                  const basePrice = currency === 'PHP' ? tier.pricePHP : tier.priceUSD;
                  const discountedPrice = basePrice * (1 - tier.discount / 100);

                  return (
                    <motion.div
                      key={tier.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.15 + idx * 0.08, ease }}
                      className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                        tier.popular
                          ? 'border-fg bg-bg shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]'
                          : 'border-line bg-bg/75 hover:border-fg/40'
                      }`}
                    >
                      <div>
                        {/* Card Top Row */}
                        <div className="flex items-center justify-between gap-2 mb-6">
                          <span className="font-serif italic text-2xl text-muted">
                            {tier.num}.
                          </span>

                          <div className="flex items-center gap-2">
                            {tier.popular && (
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-fg text-bg font-medium">
                                Most Popular
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
                              -{tier.discount}% XMAS
                            </span>
                          </div>
                        </div>

                        <h3 className="font-serif text-3xl text-fg leading-tight">
                          {tier.name}
                        </h3>
                        <p className="text-sm text-muted mt-2 leading-relaxed">
                          {tier.tagline}
                        </p>

                        {/* Price Block */}
                        <div className="mt-7 pt-6 border-t border-line">
                          <div className="flex items-baseline gap-2.5">
                            <span className="text-xs font-mono uppercase tracking-wider text-muted">
                              Starts at
                            </span>
                            <span className="font-mono text-sm text-muted line-through tabular-nums">
                              {formatMoney(basePrice, currency)}
                            </span>
                          </div>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="font-serif text-5xl text-fg tabular-nums tracking-tight">
                              {formatMoney(discountedPrice, currency)}
                            </span>
                            <span className="font-mono text-[11px] text-muted">
                              {tier.timeline}
                            </span>
                          </div>
                        </div>

                        {/* Deliverables */}
                        <ul className="mt-7 space-y-3 border-t border-line/70 pt-6">
                          {tier.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5 text-sm text-fg/90">
                              <Check className="w-4 h-4 text-fg shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA */}
                      <button
                        type="button"
                        onClick={closeAndContact}
                        className={`mt-8 w-full group inline-flex items-center justify-between px-5 py-3.5 rounded-xl border transition-all cursor-pointer ${
                          tier.popular
                            ? 'border-fg bg-fg text-bg hover:bg-transparent hover:text-fg'
                            : 'border-line bg-bg hover:border-fg hover:bg-fg hover:text-bg'
                        }`}
                      >
                        <span className="font-serif italic text-xl leading-none">
                          Claim {tier.discount}% off
                        </span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Project Development Fee Disclaimer Note */}
              <div className="mt-8 rounded-2xl border border-line bg-fg/[0.03] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg px-2.5 py-1 rounded-full border border-line bg-bg self-start sm:self-auto shrink-0">
                  Note
                </span>
                <p className="leading-relaxed">
                  Listed rates cover the <strong className="text-fg font-medium">project development fee only</strong>.
                  Final pricing may vary depending on scope or if your project includes hosting,
                  cloud services, custom domains, or third-party subscriptions.
                </p>
              </div>
            </section>

            {/* REFERRAL PARTNER PROGRAM SECTION */}
            <section id="referral-program" className="pt-8 sm:pt-12 scroll-mt-20">
              <div className="relative rounded-3xl border border-line bg-bg/80 backdrop-blur-xs p-6 sm:p-12 overflow-hidden">
                {/* Architectural Corner Crosshairs */}
                <span className="pointer-events-none absolute top-3 left-4 font-mono text-xs text-muted select-none">
                  +
                </span>
                <span className="pointer-events-none absolute top-3 right-4 font-mono text-xs text-muted select-none">
                  +
                </span>
                <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-muted select-none">
                  +
                </span>
                <span className="pointer-events-none absolute bottom-3 right-4 font-mono text-xs text-muted select-none">
                  +
                </span>

                <div className="grid gap-10 lg:grid-cols-12 items-start">
                  {/* Left: Copy & Steps */}
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-fg/[0.04] font-mono text-[10px] uppercase tracking-[0.2em] text-fg mb-5">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>02 · Referral Partner Program</span>
                    </div>

                    <h2 className="font-serif text-4xl sm:text-6xl leading-[0.95] tracking-[-0.025em]">
                      Refer a client,
                      <br />
                      <em className="text-muted">earn 10% – 20%.</em>
                    </h2>

                    <p className="mt-5 text-muted text-sm sm:text-base max-w-xl leading-relaxed">
                      Know someone who needs a website, web platform, or mobile app? Send them my
                      way and earn <strong className="text-fg font-medium">10% to 20%</strong> of
                      the total project price — no cap on referrals.
                    </p>

                    <div className="mt-8 grid gap-6 sm:grid-cols-3 border-t border-line pt-6">
                      {REFERRAL_STEPS.map((step) => (
                        <div key={step.num}>
                          <span className="font-serif italic text-xl text-muted">{step.num}.</span>
                          <h3 className="font-medium text-sm text-fg mt-1">{step.title}</h3>
                          <p className="text-xs text-muted leading-relaxed mt-1.5">{step.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Interactive Referral Earnings Calculator */}
                  <div className="lg:col-span-5 rounded-2xl border border-line bg-bg p-6 sm:p-7 shadow-sm">
                    <div className="flex items-center justify-between border-b border-line pb-4 mb-5">
                      <span className="font-serif italic text-2xl text-fg">
                        Commission Estimator
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-line text-muted">
                        10% – 20%
                      </span>
                    </div>

                    <label className="block">
                      <div className="flex items-baseline justify-between text-xs font-mono text-muted mb-2.5">
                        <span>Project Value</span>
                        <span className="text-fg text-base font-semibold tabular-nums">
                          {formatMoney(activeEstimate, currency)}
                        </span>
                      </div>

                      {currency === 'PHP' ? (
                        <input
                          type="range"
                          min={10000}
                          max={200000}
                          step={5000}
                          value={estimatePHP}
                          onChange={(e) => setEstimatePHP(Number(e.target.value))}
                          className="w-full accent-fg cursor-pointer"
                          aria-label="Project value in PHP"
                        />
                      ) : (
                        <input
                          type="range"
                          min={300}
                          max={5000}
                          step={100}
                          value={estimateUSD}
                          onChange={(e) => setEstimateUSD(Number(e.target.value))}
                          className="w-full accent-fg cursor-pointer"
                          aria-label="Project value in USD"
                        />
                      )}

                      <div className="flex justify-between font-mono text-[10px] text-muted mt-1">
                        <span>{currency === 'PHP' ? '₱10,000' : '$300'}</span>
                        <span>{currency === 'PHP' ? '₱200,000' : '$5,000'}</span>
                      </div>
                    </label>

                    <div className="mt-6 pt-5 border-t border-line/80 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-line bg-fg/[0.03] p-3.5">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                          Standard (10%)
                        </span>
                        <span className="block font-serif text-3xl text-fg tabular-nums mt-1">
                          {formatMoney(minCommission, currency)}
                        </span>
                      </div>

                      <div className="rounded-xl border border-fg/40 bg-fg/[0.06] p-3.5">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-fg">
                          Full System (20%)
                        </span>
                        <span className="block font-serif text-3xl text-fg tabular-nums mt-1">
                          {formatMoney(maxCommission, currency)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={closeAndContact}
                      className="mt-6 w-full group inline-flex items-center justify-between px-5 py-3 rounded-xl border border-fg bg-fg text-bg hover:bg-transparent hover:text-fg transition-all cursor-pointer"
                    >
                      <span className="font-serif italic text-xl leading-none">
                        Refer a project now
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
