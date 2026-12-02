import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import SectionHeader from '../../components/common/SectionHeader';
import SampleBadge from '../../components/common/SampleBadge';
import { SkeletonGrid } from '../../components/common/LoadingSpinner';

export const CaseStudiesPage = () => {
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await api.get('/case-studies');
        if (mounted) setStudies(res.data?.data || []);
      } catch {
        // Ignore
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <SEO
        title="Case Studies"
        description="In-depth RYVOJEX project case studies covering requirements, creative approach, design process, and outcomes."
      />
      <section className="py-20 min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Deep Dives"
            title="Project"
            highlight="Case Studies"
            subtitle="Step inside our creative thinking—from client requirements and strategy to execution and final outcomes."
          />

          {loading ? (
            <SkeletonGrid count={2} />
          ) : studies.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center text-[#9292A3]">
              Case studies are currently being updated.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {studies.map((cs) => (
                <Link
                  key={cs._id}
                  to={`/case-studies/${cs.slug}`}
                  className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  {cs.images?.[0]?.url && (
                    <div className="relative aspect-[16/9] bg-[#08080D] overflow-hidden">
                      <img
                        src={cs.images[0].url}
                        alt={cs.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6C3BFF]/85 text-white">
                          {cs.category || 'Case Study'}
                        </span>
                        {cs.isSample && <SampleBadge label="Sample Case Study" />}
                      </div>
                    </div>
                  )}

                  <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#9B72FF] transition-colors mb-3">
                        {cs.title}
                      </h3>
                      <p className="text-sm text-[#C5C5D0] line-clamp-3 leading-relaxed">
                        {cs.overview}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {(cs.tools || []).slice(0, 3).map((tool, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg text-[11px] bg-white/5 text-[#9292A3]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B72FF]">
                        Read Case Study <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CaseStudiesPage;
