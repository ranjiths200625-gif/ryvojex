import { useEffect, useState } from 'react';
import { Save, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import { useSettings } from '../../context/SettingsContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export const AdminSettingsPage = () => {
  const { refreshSettings } = useSettings();
  const [form, setForm] = useState({
    businessName: 'RYVOJEX',
    tagline: 'Your Vision, Our Creation.',
    email: 'hello@ryvojex.com',
    whatsapp: '919999999999',
    instagram: 'https://instagram.com/ryvojex',
    socialLinks: {
      linkedin: '',
      behance: '',
      dribbble: '',
      youtube: '',
      twitter: '',
    },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/settings');
        if (res.data?.data) {
          const d = res.data.data;
          setForm({
            businessName: d.businessName || 'RYVOJEX',
            tagline: d.tagline || 'Your Vision, Our Creation.',
            email: d.email || '',
            whatsapp: d.whatsapp || '',
            instagram: d.instagram || '',
            socialLinks: {
              linkedin: d.socialLinks?.linkedin || '',
              behance: d.socialLinks?.behance || '',
              dribbble: d.socialLinks?.dribbble || '',
              youtube: d.socialLinks?.youtube || '',
              twitter: d.socialLinks?.twitter || '',
            },
          });
        }
      } catch (err) {
        setStatus({
          type: 'error',
          message: err.response?.data?.message || 'Failed to load settings.',
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      await api.put('/settings', form);
      await refreshSettings();
      setStatus({
        type: 'success',
        message: 'Business settings saved to MongoDB and updated across the website.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message || 'Failed to save settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading studio settings..." />;

  return (
    <>
      <SEO title="Studio Settings" />
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Studio Settings</h1>
          <p className="text-sm text-[#9292A3]">
            Centralized business identity, WhatsApp number, email, and social links stored in
            MongoDB.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
          {status.message && (
            <div
              className={`p-4 rounded-xl border flex items-center gap-2.5 text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                  : 'bg-red-500/10 border-red-500/35 text-red-300'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Business Name *
              </label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Tagline *
              </label>
              <input
                type="text"
                required
                value={form.tagline}
                onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                WhatsApp Number (with country code, e.g. 919876543210) *
              </label>
              <input
                type="text"
                required
                value={form.whatsapp}
                onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Business Email *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Instagram URL
            </label>
            <input
              type="url"
              value={form.instagram}
              onChange={(e) => setForm((p) => ({ ...p, instagram: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div className="pt-2 border-t border-white/10 space-y-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#9B72FF]">
              Additional Social Links
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['linkedin', 'behance', 'dribbble', 'youtube', 'twitter'].map((network) => (
                <div key={network}>
                  <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5 capitalize">
                    {network} URL
                  </label>
                  <input
                    type="url"
                    placeholder={`https://${network}.com/...`}
                    value={form.socialLinks[network]}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        socialLinks: { ...p.socialLinks, [network]: e.target.value },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AdminSettingsPage;
