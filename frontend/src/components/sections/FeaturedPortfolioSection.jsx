import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, MessageCircle, Wrench } from 'lucide-react';
import api from '../../utils/api';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeader from '../common/SectionHeader';
import SampleBadge from '../common/SampleBadge';
import Modal from '../common/Modal';
import { SkeletonGrid } from '../common/LoadingSpinner';

export const FeaturedPortfolioSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const { settings } = useSettings();

  useEffect(() => {
    let mounted = true;
    const loadFeatured = async () => {
      try {
        const res = await api.get('/portfolio?featured=true');
        if (mounted) {
          setProjects((res.data?.data || []).slice(0, 6));
        }
      } catch {
        // Silently keep empty state if API unreachable
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadFeatured();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-20 bg-[#11111A]/50 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Selected Showcase"
          title="Featured"
          highlight="Projects"
          subtitle="Explore our creative capabilities across websites, branding, posters, photo retouching, and video editing."
        />

        {loading ? (
          <SkeletonGrid count={3} />
        ) : projects.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-[#9292A3]">
            Featured projects will appear here once published.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project._id}
                className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#08080D] overflow-hidden">
                  <img
                    src={project.thumbnail?.url}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#6C3BFF]/85 text-white backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.isSample && <SampleBadge label="Sample Work" />}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-2 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#9292A3] line-clamp-2 mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {project.tools?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.slice(0, 4).map((tool, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg text-[11px] bg-white/5 text-[#C5C5D0] border border-white/10"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B72FF] hover:text-white transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        Preview Details
                      </button>
                      <a
                        href={buildWhatsAppUrl(settings.whatsapp, {
                          service: project.category,
                          requirements: `I saw "${project.title}" in the RYVOJEX portfolio and would like something similar.`,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5C5D0] hover:text-[#25D366] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#25D366]" />
                        Enquire
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#11111A] border border-[#9B72FF]/40 hover:bg-[#6C3BFF]/20 transition-all"
          >
            View Full Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Project Preview Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || 'Project Preview'}
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#08080D]">
              <img
                src={selectedProject.thumbnail?.url}
                alt={selectedProject.title}
                className="w-full max-h-96 object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6C3BFF]/25 text-[#9B72FF] border border-[#9B72FF]/35">
                {selectedProject.category}
              </span>
              {selectedProject.isSample && <SampleBadge label="Sample Demonstration Work" />}
            </div>

            <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed">
              {selectedProject.description}
            </p>

            {selectedProject.tools?.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9292A3] mb-2 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-[#9B72FF]" />
                  Tools & Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs bg-[#08080D] text-white border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.gallery?.length > 1 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9292A3] mb-3">
                  Project Gallery
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.gallery.map((img, i) => (
                    <img
                      key={i}
                      src={img.url}
                      alt={`${selectedProject.title} gallery ${i + 1}`}
                      loading="lazy"
                      className="rounded-xl border border-white/10 w-full h-44 object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(selectedProject.category)}`}
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
              >
                Request Similar Project
              </Link>
              <a
                href={buildWhatsAppUrl(settings.whatsapp, {
                  service: selectedProject.category,
                  requirements: `Hi RYVOJEX, I'd like to enquire about a project similar to "${selectedProject.title}".`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-[#08080D] border border-[#25D366]/50"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default FeaturedPortfolioSection;
