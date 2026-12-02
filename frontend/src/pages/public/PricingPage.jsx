import { Link } from 'react-router-dom';
import { Check, MessageCircle, Sparkles } from 'lucide-react';
import SEO from '../../utils/seo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeader from '../../components/common/SectionHeader';
import GlowCard from '../../components/common/GlowCard';
import QuotationGenerator from '../../components/sections/QuotationGenerator';

const PACKAGES = [
  {
    name: 'Starter',
    badge: 'Ideal for New Launches',
    description:
      'Essential digital presence or focused single-deliverable creative package designed for individuals and early-stage ventures.',
    highlights: [
      'Single-page website / landing page OR focused logo/poster package',
      'Mobile-responsive & clean visual aesthetics',
      'Essential SEO metadata & fast loading',
      'Direct WhatsApp enquiry integration',
      'Dedicated review round before delivery',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    badge: 'Most Versatile',
    description:
      'Complete multi-page web experience or multi-asset branding and media suite tailored for growing businesses.',
    highlights: [
      'Multi-page custom website OR full visual branding kit',
      'Interactive animations & futuristic glassmorphic UI',
      'Dynamic portfolio / enquiry backend support',
      'Social media poster & reel asset readiness',
      'Priority support & collaborative revisions',
    ],
    highlighted: true,
  },
  {
    name: 'Custom',
    badge: 'Tailored Enterprise Scope',
    description:
      'Bespoke full-stack MERN applications, end-to-end brand systems, or ongoing creative production built around your roadmap.',
    highlights: [
      'Custom React + Node + MongoDB architecture',
      'Admin dashboards & content management workflows',
      'Complete multi-channel branding, photo & video suite',
      'Custom integrations & scalable deployment',
      'Dedicated creative consultation & roadmap',
    ],
    highlighted: false,
  },
];

export const PricingPage = () => {
  const { settings } = useSettings();

  return (
    <>
      <SEO
        title="Pricing & Packages"
        description="Explore RYVOJEX Starter, Professional, and Custom digital studio packages. Every project is unique — contact us for a customized quotation."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Transparent Scope"
            title="Flexible Studio"
            highlight="Packages"
            subtitle="Every project is unique. Contact us for a customized quotation."
          />

          <div className="mb-12 max-w-2xl mx-auto text-center px-6 py-4 rounded-2xl bg-[#6C3BFF]/15 border border-[#9B72FF]/35 text-sm sm:text-base font-medium text-white">
            “Every project is unique. Contact us for a customized quotation.”
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-20">
            {PACKAGES.map((pkg, idx) => {
              const waUrl = buildWhatsAppUrl(settings.whatsapp, {
                service: `${pkg.name} Package`,
                requirements: `Hi RYVOJEX! I would like a customized quotation for your ${pkg.name} package.`,
              });

              return (
                <GlowCard
                  key={pkg.name}
                  delay={idx * 0.08}
                  className={`flex flex-col justify-between h-full ${
                    pkg.highlighted
                      ? 'border-[#9B72FF]/60 shadow-[0_0_45px_rgba(108,59,255,0.28)]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#6C3BFF]/20 text-[#9B72FF] border border-[#9B72FF]/35">
                        {pkg.badge}
                      </span>
                      {pkg.highlighted && <Sparkles className="w-5 h-5 text-[#9B72FF]" />}
                    </div>

                    <h2 className="font-display text-2xl font-bold text-white mb-2">
                      {pkg.name}
                    </h2>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#9B72FF] mb-4">
                      Custom Quotation Based on Scope
                    </p>
                    <p className="text-sm text-[#C5C5D0] leading-relaxed mb-6">
                      {pkg.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#C5C5D0]">
                          <Check className="w-4 h-4 text-[#9B72FF] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-white/10 space-y-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white transition-all ${
                        pkg.highlighted
                          ? 'bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] shadow-[0_0_25px_rgba(108,59,255,0.45)]'
                          : 'bg-[#08080D] border border-[#25D366]/50 hover:border-[#25D366]'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      Get {pkg.name} Quote on WhatsApp
                    </a>
                    <Link
                      to="/contact"
                      className="w-full inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-medium text-[#C5C5D0] hover:text-white bg-white/5 transition-colors"
                    >
                      Or Send Contact Form
                    </Link>
                  </div>
                </GlowCard>
              );
            })}
          </div>

          <div className="max-w-5xl mx-auto">
            <QuotationGenerator />
          </div>
        </div>
      </section>
    </>
  );
};

export default PricingPage;
