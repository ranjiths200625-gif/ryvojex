import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Instagram, ExternalLink, Lock } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export const Footer = () => {
  const { settings } = useSettings();
  const year = new Date().getFullYear();

  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, {
    requirements: 'Hi! I would like to connect with RYVOJEX regarding a project.',
  });

  const socialEntries = [
    { label: 'Instagram', url: settings.instagram },
    { label: 'LinkedIn', url: settings.socialLinks?.linkedin },
    { label: 'Behance', url: settings.socialLinks?.behance },
    { label: 'Dribbble', url: settings.socialLinks?.dribbble },
    { label: 'YouTube', url: settings.socialLinks?.youtube },
    { label: 'X / Twitter', url: settings.socialLinks?.twitter },
  ].filter((item) => item.url && item.url.trim() !== '');

  return (
    <footer className="relative bg-[#08080D] border-t border-white/10 pt-16 pb-10 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[220px] bg-[#6C3BFF]/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo size="lg" />
            <p className="text-sm text-[#9292A3] leading-relaxed">
              {settings.tagline} A creative digital studio crafting modern websites, logos,
              posters, photo retouching, and cinematic video edits for India and worldwide.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {socialEntries.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-[#C5C5D0] bg-[#11111A] border border-white/10 hover:border-[#9B72FF]/50 hover:text-white transition-colors"
                >
                  {social.label === 'Instagram' && <Instagram className="w-3.5 h-3.5 text-[#9B72FF]" />}
                  {social.label}
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Studio
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9292A3]">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Packages</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Quotation Generator</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9292A3]">
              <li><Link to="/services" className="hover:text-white transition-colors">Website Development</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Poster Design</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Logo Design</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Photo Editing</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Video Editing</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h4>
            <div className="space-y-3 text-sm text-[#C5C5D0]">
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#9B72FF]" />
                {settings.email}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#11111A] border border-[#9B72FF]/40 hover:bg-[#6C3BFF]/20 transition-all"
            >
              Start a Project
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9292A3]">
          <p>
            © {year} {settings.businessName}. {settings.tagline} All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/client-portal" className="hover:text-[#C5C5D0] transition-colors">
              Client Portal (Coming Soon)
            </Link>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1 hover:text-[#C5C5D0] transition-colors"
            >
              <Lock className="w-3 h-3" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
