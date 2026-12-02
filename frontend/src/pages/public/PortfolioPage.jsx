import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, MessageCircle, Wrench, ExternalLink } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeader from '../../components/common/SectionHeader';
import SampleBadge from '../../components/common/SampleBadge';
import Modal from '../../components/common/Modal';
import { SkeletonGrid } from '../../components/common/LoadingSpinner';

const CATEGORIES = ['All', 'Websites', 'Posters', 'Logos', 'Photo Editing', 'Video Editing'];

export const PortfolioPage = () => {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const { settings } = useSettings();

  useEffect(() => {
    let mounted = true;
    const fetchPortfolio = async () => {
      setLoading(true);
      setError('');
      try {
        const query =
          activeCategory === 'All'
            ? '/portfolio'
            : `/portfolio?category=${encodeURIComponent(activeCategory)}`;
        const res = await api.get(query);
        if (mounted) {
          setProjects(res.data?.data || []);
        }
      } catch (err) {
        if (mounted) {
          setError(err.response?.data?.message || 'Unable to load portfolio projects.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchPortfolio();
    return () => {
      mounted = false;
    };
  }, [activeCategory]);

  return (
    <>
      <SEO
        title="Portfolio"
        description="Browse RYVOJEX creative digital portfolio across Websites, Posters, Logos, Photo Editing, and Video Editing."
      />

      <section className="py-20 min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Creative Showcase"
            title="Our"
            highlight="Portfolio"
            subtitle="Explore live and demonstration studio projects across web development, branding, graphic design, and post-production."
          />

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] text-white shadow-[0_0_20px_rgba(108,59,255,0.4)]'
                      : 'bg-[#11111A] text-[#C5C5D0] border border-white/10 hover:border-[#9B72FF]/45 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {loading ? (
            <SkeletonGrid count={6} />
          ) : error ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-red-300 border-red-500/30">
              {error}
            </div>
          ) : projects.length === 0 ? (
            <div className="glass-panel rounded-2xl p-12 text-center text-[#9292A3]">
              No published projects found in <strong className="text-white">{activeCategory}</strong>{' '}
              yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project._id}
                  className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  <div
                    onClick={() => setSelected(project)}
                    className="relative aspect-[16/10] bg-[#08080D] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={project.thumbnail?.url}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#6C3BFF]/85 text-white">
                        {project.category}
                      </span>
                      {project.isSample && <SampleBadge label="Sample Work" />}
                      {project.featured && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/40">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#9292A3] line-clamp-2 mb-4">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {project.tools?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools.map((tool, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg text-[11px] bg-white/5 text-[#C5C5D0] border border-white/10"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B72FF] hover:text-white transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          View Project
                        </button>

                        <a
                          href={buildWhatsAppUrl(settings.whatsapp, {
                            service: project.category,
                            requirements: `Hi RYVOJEX, I am interested in a project like "${project.title}".`,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5C5D0] hover:text-[#25D366] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-[#25D366]" />
                          WhatsApp Enquiry
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || 'Project Details'}
      >
        {selected && (
          <div className="space-y-6">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#08080D]">
              <img
                src={selected.thumbnail?.url}
                alt={selected.title}
                className="w-full max-h-96 object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6C3BFF]/25 text-[#9B72FF] border border-[#9B72FF]/35">
                {selected.category}
              </span>
              {selected.isSample && <SampleBadge label="Sample Demonstration Work" />}
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-white/10 text-white hover:bg-white/20"
                >
                  Live Preview <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed whitespace-pre-line">
              {selected.description}
            </p>

            {selected.tools?.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9292A3] mb-2 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-[#9B72FF]" />
                  Tools Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.tools.map((t, idx) => (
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

            {selected.gallery?.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9292A3] mb-3">
                  Image Gallery
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selected.gallery.map((img, i) => (
                    <img
                      key={i}
                      src={img.url}
                      alt={`${selected.title} ${i + 1}`}
                      loading="lazy"
                      className="rounded-xl border border-white/10 w-full h-48 object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(selected.category)}`}
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
              >
                Start Similar Project
              </Link>
              <a
                href={buildWhatsAppUrl(settings.whatsapp, {
                  service: selected.category,
                  requirements: `Hi RYVOJEX, I saw "${selected.title}" and would like to enquire about a similar project.`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-[#08080D] border border-[#25D366]/50"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default PortfolioPage;
