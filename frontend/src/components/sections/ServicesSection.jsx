import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle, Send } from 'lucide-react';
import api from '../../utils/api';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeader from '../common/SectionHeader';
import GlowCard from '../common/GlowCard';
import ServiceIcon from '../common/ServiceIcon';
import { SkeletonGrid } from '../common/LoadingSpinner';

export const ServicesSection = ({ limit, showHeader = true }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { settings } = useSettings();

  useEffect(() => {
    let mounted = true;
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        if (mounted) {
          const list = res.data?.data || [];
          setServices(limit ? list.slice(0, limit) : list);
        }
      } catch (err) {
        if (mounted) {
          setError(err.response?.data?.message || 'Unable to load services right now.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchServices();
    return () => {
      mounted = false;
    };
  }, [limit]);

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            badge="Our Expertise"
            title="Creative Digital"
            highlight="Services"
            subtitle="Tailored digital development and visual design solutions crafted to elevate your brand."
          />
        )}

        {loading ? (
          <SkeletonGrid count={3} />
        ) : error ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-red-300 border-red-500/30">
            {error}
          </div>
        ) : services.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-[#9292A3]">
            Services are currently being updated. Please contact us directly for assistance.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, {
                service: service.title,
                requirements: `I am interested in your ${service.title} service. Please share the next steps.`,
              });

              return (
                <GlowCard
                  key={service._id || service.slug}
                  delay={index * 0.06}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/35 flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(108,59,255,0.2)]">
                      <ServiceIcon name={service.icon} className="w-6 h-6 text-[#9B72FF]" />
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#C5C5D0] leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {service.features?.length > 0 && (
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#9292A3]">
                            <Check className="w-4 h-4 text-[#9B72FF] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] hover:shadow-[0_0_18px_rgba(108,59,255,0.45)] transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Enquire
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-[#C5C5D0] hover:text-white bg-[#08080D]/80 border border-white/10 hover:border-[#25D366]/60 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      WhatsApp
                    </a>
                  </div>
                </GlowCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
