import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import api from '../../utils/api';
import SectionHeader from '../common/SectionHeader';
import GlowCard from '../common/GlowCard';
import SampleBadge from '../common/SampleBadge';
import { SkeletonGrid } from '../common/LoadingSpinner';

export const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadTestimonials = async () => {
      try {
        const res = await api.get('/testimonials');
        if (mounted) {
          setTestimonials(res.data?.data || []);
        }
      } catch {
        // Keep empty on error
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadTestimonials();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-20 bg-[#11111A]/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Client Voices"
          title="Client"
          highlight="Testimonials"
          subtitle="Feedback and endorsements managed dynamically through the RYVOJEX studio platform."
        />

        {loading ? (
          <SkeletonGrid count={3} />
        ) : testimonials.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-[#9292A3]">
            Client testimonials will be published here soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <GlowCard key={item._id} delay={idx * 0.06} className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Quote className="w-7 h-7 text-[#9B72FF]/60" />
                    {item.isSample && <SampleBadge label="Sample Placeholder" />}
                  </div>

                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-4 h-4 ${
                          starIdx < (item.rating || 5)
                            ? 'text-[#9B72FF] fill-[#9B72FF]'
                            : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm text-[#C5C5D0] leading-relaxed mb-6">
                    “{item.content}”
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="font-display font-semibold text-white text-sm">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-[#9292A3] mt-0.5">{item.clientRole}</p>
                </div>
              </GlowCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
