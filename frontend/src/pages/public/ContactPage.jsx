import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Mail, MessageCircle, Send, CheckCircle2, AlertCircle, Globe2 } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl, openWhatsApp } from '../../utils/whatsapp';
import SectionHeader from '../../components/common/SectionHeader';

const SERVICE_OPTIONS = [
  'Website Development',
  'Poster Design',
  'Logo Design',
  'Photo Editing',
  'Video Editing',
  'Custom / Multiple Services',
];

export const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || 'Website Development';
  const { settings } = useSettings();
  const [submitState, setSubmitState] = useState({ type: '', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: SERVICE_OPTIONS.includes(preselectedService)
        ? preselectedService
        : 'Website Development',
      budget: '',
      message: '',
    },
  });

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setValue('service', preselectedService);
    }
  }, [preselectedService, setValue]);

  const currentValues = watch();

  const onSubmit = async (data) => {
    setSubmitState({ type: '', message: '' });
    try {
      const res = await api.post('/enquiries', {
        ...data,
        source: 'contact',
      });
      setSubmitState({
        type: 'success',
        message:
          res.data?.message ||
          'Thank you! Your enquiry has been saved and our team will reach out shortly.',
      });
      reset({
        name: '',
        email: '',
        phone: '',
        service: data.service,
        budget: '',
        message: '',
      });
    } catch (err) {
      setSubmitState({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Something went wrong while sending your enquiry. Please try again or reach us on WhatsApp.',
      });
    }
  };

  const handleWhatsAppEnquiry = () => {
    openWhatsApp(settings.whatsapp, {
      customerName: currentValues.name,
      service: currentValues.service,
      budget: currentValues.budget,
      requirements:
        currentValues.message || 'I would like to discuss a creative digital project.',
    });
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Start your digital project with RYVOJEX. Submit our project enquiry form or connect directly via WhatsApp."
      />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Get In Touch"
            title="Start Your"
            highlight="Project"
            subtitle="Share your goals, timeline, and ideas. We collaborate with clients across India and worldwide."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-3xl p-7 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {settings.businessName}
                  </h2>
                  <p className="text-sm text-[#9B72FF] mt-1">{settings.tagline}</p>
                </div>

                <div className="space-y-4 text-sm">
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#08080D]/80 border border-white/10 hover:border-[#9B72FF]/50 transition-colors"
                  >
                    <div className="p-2.5 rounded-xl bg-[#6C3BFF]/20">
                      <Mail className="w-5 h-5 text-[#9B72FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9292A3]">Business Email</p>
                      <p className="font-medium text-white">{settings.email}</p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl(settings.whatsapp, {
                      requirements: 'Hi RYVOJEX! I would like to enquire about a project.',
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#08080D]/80 border border-white/10 hover:border-[#25D366]/60 transition-colors"
                  >
                    <div className="p-2.5 rounded-xl bg-[#25D366]/15">
                      <MessageCircle className="w-5 h-5 text-[#25D366]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9292A3]">WhatsApp Direct</p>
                      <p className="font-medium text-white">Chat Instantly on WhatsApp</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#08080D]/80 border border-white/10">
                    <div className="p-2.5 rounded-xl bg-[#6C3BFF]/20">
                      <Globe2 className="w-5 h-5 text-[#9B72FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9292A3]">Availability</p>
                      <p className="font-medium text-white">Serving India & International Clients</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6 border-[#9B72FF]/30"
              >
                {submitState.message && (
                  <div
                    className={`p-4 rounded-xl border flex items-start gap-3 text-sm ${
                      submitState.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                        : 'bg-red-500/10 border-red-500/35 text-red-300'
                    }`}
                  >
                    {submitState.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <span>{submitState.message}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      {...register('name', {
                        required: 'Full name is required',
                        minLength: { value: 2, message: 'Name must be at least 2 characters' },
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register('email', {
                        required: 'Email address is required',
                        pattern: {
                          value: /^\S+@\S+\.\S+$/,
                          message: 'Please enter a valid email address',
                        },
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      {...register('phone', {
                        required: 'WhatsApp number is required',
                        minLength: { value: 7, message: 'Please enter a valid phone number' },
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                      Service Selection *
                    </label>
                    <select
                      {...register('service', { required: 'Please select a service' })}
                      className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#9B72FF]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-xs text-red-400 mt-1">{errors.service.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                    Estimated Budget (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., INR 15,000 / USD 300 / Flexible"
                    {...register('budget')}
                    className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                    Project Description *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your vision, goals, deliverables, and timeline..."
                    {...register('message', {
                      required: 'Project description is required',
                      minLength: {
                        value: 10,
                        message: 'Please provide at least a short description of your project',
                      },
                    })}
                    className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] shadow-[0_0_25px_rgba(108,59,255,0.4)] hover:shadow-[0_0_35px_rgba(155,114,255,0.6)] disabled:opacity-60 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppEnquiry}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-white bg-[#08080D] border border-[#25D366]/50 hover:border-[#25D366] transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    Send via WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
