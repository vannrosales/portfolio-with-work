import ScrollReveal from '../ScrollReveal';

const socials = [
  { label: 'GitHub', href: 'https://github.com/vannrosales' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/giovanni-hanz-guino-971118378/' },
  { label: 'Discord', href: 'https://discord.com/awsdvann' },
  { label: 'Instagram', href: 'https://instagram.com/008.vann' },
  { label: 'Facebook', href: 'https://www.facebook.com/nnav.08' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-32 scroll-mt-10">
      <ScrollReveal className="flex items-center justify-between text-xs text-muted border-t border-line pt-6">
        <span>Get in touch</span>
        <span className="tabular-nums">(07)</span>
      </ScrollReveal>

      <h2 className="font-serif text-[22vw] sm:text-[16vw] lg:text-[13rem] leading-[0.85] tracking-[-0.04em] mt-10">
        <ScrollReveal>Let&rsquo;s</ScrollReveal>
        <ScrollReveal delay={0.12}><em className="pl-[0.6em]">talk.</em></ScrollReveal>
      </h2>

      {/* Pricing & Holiday Rates CTA Strip */}
      <ScrollReveal delay={0.14} className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
        <p className="text-sm text-muted">
          Have a project in mind? <span className="text-fg">Christmas 20–30% off</span> &amp; <span className="text-fg">5–10% referral</span> rates are open.
        </p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-pricing-page'))}
          className="group inline-flex items-center gap-2 font-serif italic text-2xl text-fg cursor-pointer"
        >
          <span className="link">View pricing &amp; offers</span>
          <span className="not-italic font-sans text-base transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </ScrollReveal>

      <ScrollReveal delay={0.18} className="mt-12">
        <p className="text-xs text-muted mb-4">Elsewhere</p>
        <ul className="border-t border-line">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between border-b border-line py-4"
              >
                <span className="font-serif text-2xl sm:text-3xl transition-all duration-500 group-hover:italic group-hover:translate-x-1">
                  {s.label}
                </span>
                <span className="text-muted transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
