import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Snowflake, Check, ArrowUpRight, X, Copy } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const EMAIL = 'giovannihanzguino@gmail.com';
const FACEBOOK_URL = 'https://www.facebook.com/nnav.08';

const ease = [0.16, 1, 0.3, 1];

const TIERS = [
  {
    id: 'starter',
    num: '01',
    name: 'Brand & Business Website',
    tagline:
      'For businesses, founders, and professionals who want a polished online presence that converts visitors into clients.',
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
    tagline:
      'Complete online platforms, client portals, booking systems, and management dashboards tailored to your operations.',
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
    tagline:
      'End-to-end business software spanning web, mobile, or desktop — built to scale across branches and teams.',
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
    body: 'Once the scope is approved, your referral commission is locked in — 5% to 10% based on project tier.',
  },
  {
    num: '03',
    title: 'Get paid directly',
    body: 'Receive your payout via GCash, bank transfer, or PayPal as soon as the client settles the project.',
  },
];

const PRESETS_PHP = [
  { label: '₱15k', value: 15000 },
  { label: '₱45k', value: 45000 },
  { label: '₱90k', value: 90000 },
  { label: '₱150k', value: 150000 },
];

const PRESETS_USD = [
  { label: '$350', value: 350 },
  { label: '$1.2k', value: 1200 },
  { label: '$2.4k', value: 2400 },
  { label: '$4k', value: 4000 },
];

const FAQ_ITEMS = [
  {
    q: 'How do payments work?',
    a: 'Projects start with a 50% downpayment upon scope approval, with the remaining 50% settled upon final review and launch. Milestone splits are also available for larger systems.',
  },
  {
    q: 'Are hosting, domains, and cloud fees included?',
    a: 'Listed rates cover the project development fee only. Custom domains, web hosting, cloud databases, or third-party subscriptions are billed separately depending on your business needs, and I will help set up the most cost-effective setup for you.',
  },
  {
    q: 'Are revisions and post-launch support included?',
    a: 'Yes. Every package includes dedicated review rounds during development plus a post-launch support window to ensure everything runs smoothly for your team.',
  },
  {
    q: 'How and when are 5%–10% referral payouts sent?',
    a: 'Once your referred client approves the project scope and settles payment, your 5%–10% commission is sent directly via GCash, bank transfer, or PayPal. There is no limit on referrals.',
  },
];

function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="pricing-faq" className="pt-14 sm:pt-20 scroll-mt-20">
      <div className="mb-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          03 · Common Questions
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl mt-1">
          Before we <em>start.</em>
        </h2>
      </div>

      <div className="border-t border-line">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full py-5 sm:py-6 flex items-baseline justify-between gap-6 text-left cursor-pointer group"
              >
                <span className="font-serif text-2xl sm:text-3xl text-fg group-hover:italic transition-all">
                  {item.q}
                </span>
                <span
                  className={`font-mono text-sm text-muted group-hover:text-fg transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-45 text-fg' : ''
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: isOpen ? 'auto' : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.32, ease }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
                  {item.a}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function InquiryModal({ context, onClose }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const summaryText = [
    context.type === 'referral' ? '[REFERRAL INQUIRY]' : '[PROJECT INQUIRY]',
    `Selection: ${context.label}`,
    `Name: ${name.trim()}`,
    `Contact: ${contact.trim()}`,
    details.trim() ? `Details: ${details.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || submitting) return;
    setSubmitting(true);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('project_inquiries').insert([
          {
            inquiry_type: context.type,
            package_label: context.label,
            name: name.trim(),
            contact: contact.trim(),
            details: details.trim(),
            created_at: new Date().toISOString(),
          },
        ]);
      } catch {
        // Fallback: user can also send immediately via Messenger or Email below
      }
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  const handleCopyAndOpenFacebook = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be blocked in insecure contexts
    }
    window.open(FACEBOOK_URL, '_blank', 'noopener,noreferrer');
  };

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `${context.type === 'referral' ? 'Referral' : 'Project'} Inquiry — ${context.title}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-xs cursor-pointer"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.35, ease }}
        className="relative z-10 w-full max-w-lg rounded-2xl border border-line bg-bg text-fg p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {context.type === 'referral' ? 'Referral Partner' : 'Christmas Booking'}
            </span>
            <h3 className="font-serif italic text-3xl text-fg leading-tight mt-0.5">
              {context.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-line hover:border-fg hover:bg-fg hover:text-bg flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close inquiry modal"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Pre-filled Selection Pill */}
        <div className="mt-4 px-3.5 py-2.5 rounded-xl border border-line bg-fg/[0.03] font-mono text-xs text-fg">
          {context.label}
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Your Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Dela Cruz"
                className="mt-1.5 w-full bg-transparent border-0 border-b border-line py-2 text-base text-fg focus:outline-none focus:border-fg transition-colors placeholder:text-muted/50"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Facebook / Email / Phone
              </span>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. fb.com/juan or juan@gmail.com"
                className="mt-1.5 w-full bg-transparent border-0 border-b border-line py-2 text-base text-fg focus:outline-none focus:border-fg transition-colors placeholder:text-muted/50"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {context.type === 'referral'
                  ? 'Who are you referring & what do they need?'
                  : 'Brief project details (optional)'}
              </span>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={
                  context.type === 'referral'
                    ? 'Business name, type of website/system they need…'
                    : 'Tell me a little about your business and target launch…'
                }
                className="mt-1.5 w-full resize-none bg-transparent border-0 border-b border-line py-2 text-base text-fg focus:outline-none focus:border-fg transition-colors placeholder:text-muted/50"
              />
            </label>

            <button
              type="submit"
              disabled={submitting || !name.trim() || !contact.trim()}
              className="w-full group inline-flex items-center justify-between px-5 py-3.5 rounded-xl border border-fg bg-fg text-bg hover:bg-transparent hover:text-fg transition-all cursor-pointer disabled:opacity-40"
            >
              <span className="font-serif italic text-xl leading-none">
                {submitting ? 'Sending…' : 'Continue & send inquiry'}
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-line bg-fg/[0.03] p-4">
              <p className="font-serif italic text-2xl text-fg">Inquiry received!</p>
              <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                For the fastest reply, send your pre-filled summary directly via Facebook or Email:
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyAndOpenFacebook}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-fg bg-fg text-bg hover:bg-transparent hover:text-fg transition-all text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copied ? 'Copied! Opening FB…' : 'Copy & DM on FB'}</span>
              </button>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-line bg-bg hover:border-fg transition-all text-xs font-mono uppercase tracking-wider text-fg"
              >
                <span>Send via Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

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
  const [inquiryContext, setInquiryContext] = useState(null);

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
        if (inquiryContext) {
          setInquiryContext(null);
        } else {
          setIsOpen(false);
        }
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
  }, [isOpen, inquiryContext]);

  const openPackageInquiry = (tier, discountedPrice) => {
    setInquiryContext({
      type: 'booking',
      title: `Claim ${tier.discount}% off`,
      label: `${tier.name} · -${tier.discount}% Xmas (Starts at ${formatMoney(discountedPrice, currency)})`,
    });
  };

  const openReferralInquiry = () => {
    setInquiryContext({
      type: 'referral',
      title: 'Refer a project',
      label: `Est. Project ${formatMoney(activeEstimate, currency)} · Commission ${formatMoney(minCommission, currency)} – ${formatMoney(maxCommission, currency)} (5–10%)`,
    });
  };

  const handleClose = () => {
    setIsOpen(false);
    if (window.location.hash === '#pricing') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const activeEstimate = currency === 'PHP' ? estimatePHP : estimateUSD;
  const minCommission = activeEstimate * 0.05;
  const maxCommission = activeEstimate * 0.1;
  const presets = currency === 'PHP' ? PRESETS_PHP : PRESETS_USD;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.45, ease }}
          className="fixed inset-0 z-50 bg-bg text-fg overflow-y-auto min-h-screen selection:bg-fg selection:text-bg"
          role="dialog"
          aria-modal="true"
          aria-label="Pricing and Christmas Offers"
        >
          {/* Subtle Architectural Dot-Grid Background */}
          <div
            className="pointer-events-none fixed inset-0 opacity-[0.18] dark:opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
            aria-hidden="true"
          />

          {/* Sticky Minimal Top Bar */}
          <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
            <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Pricing &amp; Offers
                </span>
                <span className="hidden sm:inline text-line">/</span>
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-fg">
                  <Snowflake className="w-3 h-3 text-muted" aria-hidden="true" />
                  <span>Christmas 20–30% Off</span>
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
            {/* COMPACT EDITORIAL PRICING HERO */}
            <section className="pt-10 sm:pt-14 pb-10 sm:pb-12 border-b border-line">
              {/* Minimalist Urgency Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.04, ease }}
                className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-5"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fg opacity-50" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-fg" />
                </span>
                <span className="text-fg">Holiday Rates · 20–30% Off</span>
                <span className="text-line">·</span>
                <span>Limited December Slots</span>
              </motion.div>

              {/* Editorial Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease }}
                className="font-serif text-[clamp(2.75rem,8vw,5.75rem)] leading-[0.94] tracking-[-0.03em]"
              >
                Transparent pricing{' '}
                <span className="text-muted">for software built</span> <em>to last.</em>
              </motion.h1>

              {/* Hero Bottom Row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease }}
                className="mt-7 grid gap-6 md:grid-cols-[1.4fr_auto] items-end"
              >
                <p className="text-muted text-sm sm:text-base max-w-xl leading-relaxed">
                  Clear, fixed-scope packages built around your business goals — faster turnaround,
                  zero hidden fees, and reliable delivery from day one. Book this Christmas season
                  to lock in <span className="text-fg font-medium">20%–30% off</span>.
                </p>

                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <a
                    href="#pricing-tiers"
                    className="link font-serif italic text-xl leading-none text-fg"
                  >
                    Explore packages ↓
                  </a>
                  <a
                    href="#referral-program"
                    className="link font-serif italic text-xl leading-none text-muted hover:text-fg"
                  >
                    5–10% referral program ↓
                  </a>
                </div>
              </motion.div>
            </section>

            {/* ARCHITECTURAL 3-COLUMN PRICING LEDGER */}
            <section id="pricing-tiers" className="py-12 sm:py-16 scroll-mt-20">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    01 · Packages
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl mt-1">
                    Christmas <em>rates.</em>
                  </h2>
                </div>
                <p className="text-xs font-mono text-muted">
                  Seasonal 20%–30% discount already applied below.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-bg/85 backdrop-blur-xs overflow-hidden grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line">
                {TIERS.map((tier, idx) => {
                  const basePrice = currency === 'PHP' ? tier.pricePHP : tier.priceUSD;
                  const discountedPrice = basePrice * (1 - tier.discount / 100);
                  const savings = basePrice - discountedPrice;

                  return (
                    <motion.div
                      key={tier.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.12 + idx * 0.07, ease }}
                      className={`relative flex flex-col justify-between p-6 sm:p-8 transition-colors ${
                        tier.popular ? 'bg-fg/[0.03]' : 'bg-transparent'
                      }`}
                    >
                      {/* Subtle top ink rule for recommended tier */}
                      {tier.popular && (
                        <div
                          className="absolute inset-x-0 top-0 h-[2px] bg-fg"
                          aria-hidden="true"
                        />
                      )}

                      <div>
                        {/* Card Top Row */}
                        <div className="flex items-center justify-between gap-2 mb-6">
                          <span className="font-serif italic text-2xl text-muted">
                            {tier.num}.
                          </span>

                          <div className="flex items-center gap-2">
                            {tier.popular && (
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-fg text-bg font-medium">
                                Recommended
                              </span>
                            )}
                            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-line text-fg">
                              -{tier.discount}%
                            </span>
                          </div>
                        </div>

                        <h3 className="font-serif text-3xl text-fg leading-tight">
                          {tier.name}
                        </h3>
                        <p className="text-sm text-muted mt-2 leading-relaxed">
                          {tier.tagline}
                        </p>

                        {/* Price & Exact Savings Block */}
                        <div className="mt-7 pt-6 border-t border-line">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <div className="flex items-baseline gap-2">
                              <span className="uppercase tracking-wider text-muted">Starts at</span>
                              <span className="text-muted line-through tabular-nums">
                                {formatMoney(basePrice, currency)}
                              </span>
                            </div>
                            <span className="text-fg font-medium tabular-nums">
                              Save {formatMoney(savings, currency)}
                            </span>
                          </div>

                          <div className="flex items-baseline justify-between mt-1.5">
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
                        onClick={() => openPackageInquiry(tier, discountedPrice)}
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
              <div className="mt-6 rounded-xl border border-line bg-bg/70 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg px-2.5 py-0.5 rounded-full border border-line bg-bg self-start sm:self-auto shrink-0">
                  Note
                </span>
                <p className="leading-relaxed">
                  Listed rates cover the{' '}
                  <strong className="text-fg font-medium">project development fee only</strong>.
                  Final pricing may vary depending on scope or if your project includes hosting,
                  cloud services, custom domains, or third-party subscriptions.
                </p>
              </div>
            </section>

            {/* REFERRAL PARTNER PROGRAM SECTION */}
            <section id="referral-program" className="pt-6 sm:pt-10 scroll-mt-20">
              <div className="relative rounded-2xl border border-line bg-bg/85 backdrop-blur-xs p-6 sm:p-10 overflow-hidden">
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
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      02 · Referral Partner Program
                    </span>

                    <h2 className="font-serif text-4xl sm:text-6xl leading-[0.95] tracking-[-0.025em] mt-2">
                      Refer a client,
                      <br />
                      <em className="text-muted">earn 5% – 10%.</em>
                    </h2>

                    <p className="mt-5 text-muted text-sm sm:text-base max-w-xl leading-relaxed">
                      Know someone who needs a website, web platform, or mobile app? Send them my
                      way and earn <strong className="text-fg font-medium">5% to 10%</strong> of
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
                  <div className="lg:col-span-5 rounded-xl border border-line bg-bg p-6 sm:p-7">
                    <div className="flex items-center justify-between border-b border-line pb-4 mb-5">
                      <span className="font-serif italic text-2xl text-fg">
                        Commission Estimator
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-line text-muted">
                        5% – 10%
                      </span>
                    </div>

                    {/* Quick-Tap Presets */}
                    <div className="grid grid-cols-4 gap-2 mb-5">
                      {presets.map((preset) => {
                        const isActive = activeEstimate === preset.value;
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              currency === 'PHP'
                                ? setEstimatePHP(preset.value)
                                : setEstimateUSD(preset.value)
                            }
                            className={`py-1.5 rounded-lg border font-mono text-xs transition-all cursor-pointer ${
                              isActive
                                ? 'border-fg bg-fg text-bg font-medium'
                                : 'border-line bg-transparent text-muted hover:border-fg/50 hover:text-fg'
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>

                    <label className="block">
                      <div className="flex items-baseline justify-between text-xs font-mono text-muted mb-2">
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
                      <div className="rounded-xl border border-line bg-fg/[0.02] p-3.5">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                          Standard (5%)
                        </span>
                        <span className="block font-serif text-3xl text-fg tabular-nums mt-1">
                          {formatMoney(minCommission, currency)}
                        </span>
                      </div>

                      <div className="rounded-xl border border-fg/40 bg-fg/[0.05] p-3.5">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-fg">
                          Full System (10%)
                        </span>
                        <span className="block font-serif text-3xl text-fg tabular-nums mt-1">
                          {formatMoney(maxCommission, currency)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openReferralInquiry}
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

            {/* MINIMALIST FAQ ACCORDION */}
            <FaqAccordion />
          </main>

          {/* Pre-Filled Booking & Referral Inquiry Modal */}
          <AnimatePresence>
            {inquiryContext && (
              <InquiryModal
                context={inquiryContext}
                onClose={() => setInquiryContext(null)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
