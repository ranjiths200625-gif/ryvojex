import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export const ContactCtaSection = () => {
  const { settings } = useSettings();

  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, {
    requirements: 'Hi RYVOJEX! I have an idea and would like to discuss starting a project.',
  });

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl glass-panel p-8 sm:p-14 overflow-hidden text-center border-[#9B72FF]/35 shadow-[0_0_60px_rgba(108,59,255,0.2)]">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#6C3BFF]/25 blur-[120px]" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium uppercase tracking-wider bg-[#6C3BFF]/20 text-[#9B72FF] border border-[#9B72FF]/30">
              <Sparkles className="w-3.5 h-3.5" />
              Let’s Build Together
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Ready to Transform Your Vision Into{' '}
              <span className="text-[#9B72FF]">Digital Reality?</span>
            </h2>

            <p className="text-base sm:text-lg text-[#C5C5D0]">
              Tell us about your website, branding, poster, photo, or video project and get a
              customized quotation tailored to your goals.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] shadow-[0_0_28px_rgba(108,59,255,0.45)] hover:-translate-y-0.5 transition-all"
              >
                Generate Custom Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-white bg-[#08080D]/80 border border-white/15 hover:border-[#9B72FF]/60 transition-all"
              >
                Send Enquiry
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-medium text-white bg-[#11111A] border border-[#25D366]/45 hover:border-[#25D366] transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCtaSection;
