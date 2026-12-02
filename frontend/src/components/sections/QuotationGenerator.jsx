import { useState } from 'react';
import { CheckCircle2, MessageCircle, FileCheck2, RotateCcw, Sparkles } from 'lucide-react';
import api from '../../utils/api';
import { useSettings } from '../../context/SettingsContext';
import { openWhatsApp, buildWhatsAppUrl } from '../../utils/whatsapp';

const SERVICES_LIST = [
  'Website Development',
  'Poster Design',
  'Logo Design',
  'Photo Editing',
  'Video Editing',
];

const COMPLEXITY_LEVELS = [
  { label: 'Essential / Starter', desc: 'Focused scope & clean core deliverables' },
  { label: 'Standard / Growth', desc: 'Multi-section / multi-asset creative scope' },
  { label: 'Advanced / Custom', desc: 'Tailored interactive architecture & full branding' },
];

const FEATURE_OPTIONS = {
  'Website Development': [
    'Responsive Mobile-First Design',
    'Custom UI/UX Animations',
    'Contact & Enquiry Integration',
    'CMS / Admin Dashboard',
    'SEO & Performance Optimization',
    'WhatsApp Integration',
  ],
  'Poster Design': [
    'Print-Ready High Resolution',
    'Social Media Size Variants',
    'Custom Illustration / Visuals',
    'Event Typography System',
    'Editable Source Files',
  ],
  'Logo Design': [
    'Multiple Initial Concepts',
    'Minimalist / Futuristic Monogram',
    'Brand Color & Font Guide',
    'Vector Source Files (SVG/AI)',
    'Social Profile & Favicon Kit',
  ],
  'Photo Editing': [
    'Studio Skin & Product Retouching',
    'Background Removal / Replacement',
    'Cinematic Color Grading',
    'Composite Manipulation',
    'Batch E-Commerce Export',
  ],
  'Video Editing': [
    'Reels / Shorts Vertical Formatting',
    'Dynamic Captions & Subtitles',
    'Motion Graphics & Transitions',
    'Color Grading & Sound Design',
    'Promotional / Launch Cut',
  ],
};

const TIMELINES = [
  'Flexible (Standard Studio Pace)',
  '1 – 2 Weeks',
  '2 – 4 Weeks',
  'Priority / Urgent Delivery',
];

export const QuotationGenerator = ({ defaultService = 'Website Development' }) => {
  const { settings } = useSettings();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES_LIST.includes(defaultService) ? defaultService : 'Website Development',
    complexity: 'Standard / Growth',
    features: [],
    timeline: '1 – 2 Weeks',
    additionalRequirements: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState(null);

  const toggleFeature = (feature) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  };

  const handleServiceChange = (service) => {
    setFormData((prev) => ({
      ...prev,
      service,
      features: [],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please enter your name, email address, and WhatsApp number to generate and save your quotation request.');
      return;
    }

    setSubmitting(true);

    const compiledMessage = [
      `Quotation Request — ${formData.service}`,
      `Complexity: ${formData.complexity}`,
      `Timeline: ${formData.timeline}`,
      `Selected Features: ${formData.features.length ? formData.features.join(', ') : 'Standard package scope'}`,
      `Additional Requirements: ${formData.additionalRequirements || 'None specified'}`,
    ].join('\n');

    try {
      await api.post('/enquiries', {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        message: compiledMessage,
        source: 'quotation',
        quotationDetails: {
          complexity: formData.complexity,
          features: formData.features,
          timeline: formData.timeline,
          additionalRequirements: formData.additionalRequirements.trim(),
        },
      });

      const generated = { ...formData };
      setSummary(generated);

      // Open WhatsApp with prefilled quotation summary
      openWhatsApp(settings.whatsapp, {
        customerName: generated.name,
        service: generated.service,
        requirements: [
          `Complexity: ${generated.complexity}`,
          `Timeline: ${generated.timeline}`,
          `Features: ${generated.features.join(', ') || 'Discuss during discovery'}`,
          generated.additionalRequirements ? `Notes: ${generated.additionalRequirements}` : '',
        ]
          .filter(Boolean)
          .join(' | '),
      });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not save your quotation request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const availableFeatures = FEATURE_OPTIONS[formData.service] || [];

  if (summary) {
    const waUrl = buildWhatsAppUrl(settings.whatsapp, {
      customerName: summary.name,
      service: summary.service,
      requirements: [
        `Complexity: ${summary.complexity}`,
        `Timeline: ${summary.timeline}`,
        `Features: ${summary.features.join(', ') || 'Custom discussion'}`,
        summary.additionalRequirements ? `Notes: ${summary.additionalRequirements}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
    });

    return (
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border-[#9B72FF]/40 space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30">
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Project Summary Ready & Saved
            </h3>
            <p className="text-sm text-[#C5C5D0] mt-1">
              Your custom quotation request has been saved to our studio system. Review your
              summary below and continue on WhatsApp for a tailored estimate.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#08080D]/80 border border-white/10 p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#9292A3]">Client</span>
              <p className="font-medium text-white mt-0.5">{summary.name}</p>
              <p className="text-xs text-[#9292A3]">{summary.email} • {summary.phone}</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#9292A3]">Selected Service</span>
              <p className="font-semibold text-[#9B72FF] mt-0.5">{summary.service}</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#9292A3]">Project Complexity</span>
              <p className="text-white mt-0.5">{summary.complexity}</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#9292A3]">Delivery Timeline</span>
              <p className="text-white mt-0.5">{summary.timeline}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10">
            <span className="text-xs uppercase tracking-wider text-[#9292A3]">Required Features</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {summary.features.length > 0 ? (
                summary.features.map((feat) => (
                  <span
                    key={feat}
                    className="px-3 py-1 rounded-lg text-xs bg-[#6C3BFF]/20 text-white border border-[#9B72FF]/35"
                  >
                    {feat}
                  </span>
                ))
              ) : (
                <span className="text-sm text-[#C5C5D0]">To be scoped during consultation</span>
              )}
            </div>
          </div>

          {summary.additionalRequirements && (
            <div className="pt-3 border-t border-white/10">
              <span className="text-xs uppercase tracking-wider text-[#9292A3]">
                Additional Requirements
              </span>
              <p className="text-sm text-[#C5C5D0] mt-1 whitespace-pre-line">
                {summary.additionalRequirements}
              </p>
            </div>
          )}

          <p className="text-xs text-[#9292A3] pt-2 italic">
            * Every project is unique. RYVOJEX provides custom quotations after reviewing your
            specific goals and deliverables.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#25D366]/20 border border-[#25D366]/60 hover:bg-[#25D366]/30 transition-all"
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            Open WhatsApp Summary
          </a>
          <button
            type="button"
            onClick={() => setSummary(null)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-[#C5C5D0] bg-white/5 border border-white/10 hover:text-white transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Create Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel rounded-3xl p-6 sm:p-10 border-[#9B72FF]/30 space-y-8"
    >
      <div className="flex items-center justify-between flex-wrap gap-3 pb-5 border-b border-white/10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#9B72FF]">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Scope Builder
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            Project Quotation Generator
          </h3>
        </div>
        <span className="text-xs text-[#9292A3]">
          Every project is unique — custom quotation on review
        </span>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Step 1: Select Service */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-white">
          1. Select Service
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICES_LIST.map((svc) => {
            const active = formData.service === svc;
            return (
              <button
                key={svc}
                type="button"
                onClick={() => handleServiceChange(svc)}
                className={`px-4 py-3 rounded-xl text-sm font-medium text-left border transition-all ${
                  active
                    ? 'bg-[#6C3BFF]/25 border-[#9B72FF] text-white shadow-[0_0_20px_rgba(108,59,255,0.25)]'
                    : 'bg-[#08080D]/70 border-white/10 text-[#C5C5D0] hover:border-white/25'
                }`}
              >
                {svc}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Project Complexity */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-white">
          2. Project Complexity
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {COMPLEXITY_LEVELS.map((lvl) => {
            const active = formData.complexity === lvl.label;
            return (
              <button
                key={lvl.label}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, complexity: lvl.label }))}
                className={`p-4 rounded-xl text-left border transition-all ${
                  active
                    ? 'bg-[#6C3BFF]/25 border-[#9B72FF] text-white'
                    : 'bg-[#08080D]/70 border-white/10 text-[#C5C5D0] hover:border-white/25'
                }`}
              >
                <div className="font-semibold text-sm">{lvl.label}</div>
                <div className="text-xs text-[#9292A3] mt-1">{lvl.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Required Features */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-white">
          3. Required Features
        </label>
        <div className="flex flex-wrap gap-2.5">
          {availableFeatures.map((feat) => {
            const selected = formData.features.includes(feat);
            return (
              <button
                key={feat}
                type="button"
                onClick={() => toggleFeature(feat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                  selected
                    ? 'bg-[#6C3BFF]/30 border-[#9B72FF] text-white'
                    : 'bg-[#08080D]/70 border-white/10 text-[#C5C5D0] hover:border-white/30'
                }`}
              >
                {selected ? '✓ ' : '+ '}
                {feat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 4: Delivery Timeline */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-white">
          4. Delivery Timeline
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TIMELINES.map((tl) => {
            const active = formData.timeline === tl;
            return (
              <button
                key={tl}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, timeline: tl }))}
                className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                  active
                    ? 'bg-[#6C3BFF]/25 border-[#9B72FF] text-white'
                    : 'bg-[#08080D]/70 border-white/10 text-[#C5C5D0] hover:border-white/25'
                }`}
              >
                {tl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 5: Additional Requirements & Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          5. Additional Requirements
        </label>
        <textarea
          rows={4}
          value={formData.additionalRequirements}
          onChange={(e) =>
            setFormData((p) => ({ ...p, additionalRequirements: e.target.value }))
          }
          placeholder="Describe your brand, inspiration, reference links, or specific deliverables..."
          className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#9292A3]">
          Saves your request securely and prepares a prefilled WhatsApp summary.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] shadow-[0_0_25px_rgba(108,59,255,0.4)] hover:shadow-[0_0_35px_rgba(155,114,255,0.6)] disabled:opacity-60 transition-all"
        >
          <FileCheck2 className="w-5 h-5" />
          {submitting ? 'Generating Summary...' : 'Generate Summary & Send'}
        </button>
      </div>
    </form>
  );
};

export default QuotationGenerator;
