import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Layers, Target, Compass, CheckCircle2 } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SampleBadge from '../../components/common/SampleBadge';

export const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const [study, setStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { settings } = useSettings();

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await api.get(`/case-studies/${slug}`);
        if (mounted) setStudy(res.data?.data || null);
      } catch (err) {
        if (mounted) setError(err.response?.data?.message || 'Case study not found.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <LoadingSpinner label="Loading case study..." />
      </div>
    );
  }

  if (error || !study) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">Case Study Not Found</h1>
        <p className="text-[#9292A3]">{error}</p>
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6C3BFF] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Studies
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={study.title} description={study.overview} />

      <article className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-[#9292A3] hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Case Studies
            </Link>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6C3BFF]/25 text-[#9B72FF] border border-[#9B72FF]/35">
                {study.category || 'Case Study'}
              </span>
              {study.isSample && <SampleBadge label="Sample Demonstration Case Study" />}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {study.title}
            </h1>
          </div>

          {study.images?.[0]?.url && (
            <div className="rounded-3xl overflow-hidden border border-[#9B72FF]/25 bg-[#11111A]">
              <img
                src={study.images[0].url}
                alt={study.images[0].caption || study.title}
                className="w-full max-h-[500px] object-cover"
              />
              {study.images[0].caption && (
                <p className="px-6 py-3 text-xs text-[#9292A3] border-t border-white/10">
                  {study.images[0].caption}
                </p>
              )}
            </div>
          )}

          {/* Narrative Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#9B72FF] font-display font-semibold">
                <Compass className="w-5 h-5" /> Project Overview
              </div>
              <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed whitespace-pre-line">
                {study.overview}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#9B72FF] font-display font-semibold">
                <Target className="w-5 h-5" /> Client Requirements
              </div>
              <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed whitespace-pre-line">
                {study.requirements}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#9B72FF] font-display font-semibold">
                <Layers className="w-5 h-5" /> Creative Approach
              </div>
              <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed whitespace-pre-line">
                {study.approach}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#9B72FF] font-display font-semibold">
                <CheckCircle2 className="w-5 h-5" /> Final Outcome
              </div>
              <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed whitespace-pre-line">
                {study.outcome}
              </p>
            </div>
          </div>

          {study.designProcess && (
            <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-3">
              <h2 className="font-display text-xl font-bold text-white">Design Process</h2>
              <p className="text-sm sm:text-base text-[#C5C5D0] leading-relaxed whitespace-pre-line">
                {study.designProcess}
              </p>
            </div>
          )}

          {study.images?.length > 1 && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-white">Project Images</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {study.images.map((img, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden border border-white/10 bg-[#11111A]"
                  >
                    <img
                      src={img.url}
                      alt={img.caption || `${study.title} ${i + 1}`}
                      loading="lazy"
                      className="w-full h-64 object-cover"
                    />
                    {img.caption && (
                      <p className="px-4 py-2.5 text-xs text-[#9292A3]">{img.caption}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 border-[#9B72FF]/35">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Inspired by this project?
              </h3>
              <p className="text-sm text-[#9292A3] mt-1">
                Let’s create something tailored to your brand.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
              >
                Request Custom Quote
              </Link>
              <a
                href={buildWhatsAppUrl(settings.whatsapp, {
                  service: study.category || 'Creative Project',
                  requirements: `Hi RYVOJEX, I reviewed your case study "${study.title}" and would like to discuss a project.`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-white bg-[#08080D] border border-[#25D366]/50"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default CaseStudyDetailPage;
