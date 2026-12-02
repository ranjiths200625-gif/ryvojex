import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ServiceIcon, { AVAILABLE_SERVICE_ICONS } from '../../components/common/ServiceIcon';

const EMPTY_SERVICE = {
  title: '',
  description: '',
  icon: 'Globe',
  features: '',
  published: true,
  order: 0,
};

export const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchServices = async () => {
    try {
      const res = await api.get('/services?includeDrafts=true');
      setServices(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title || '',
      description: svc.description || '',
      icon: svc.icon || 'Globe',
      features: (svc.features || []).join('\n'),
      published: Boolean(svc.published),
      order: svc.order || 0,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      ...form,
      features: form.features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
      } else {
        await api.post('/services', payload);
      }
      setModalOpen(false);
      await fetchServices();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await api.delete(`/services/${id}`);
      await fetchServices();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete service.');
    }
  };

  return (
    <>
      <SEO title="Manage Services" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Services Management</h1>
            <p className="text-sm text-[#9292A3]">
              Add, edit, or update studio service descriptions and features.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
          >
            <Plus className="w-4 h-4" />
            Add Service
          </button>
        </div>

        {error && !modalOpen && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading services..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div
                key={svc._id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/35 flex items-center justify-center">
                      <ServiceIcon name={svc.icon} className="w-5 h-5 text-[#9B72FF]" />
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        svc.published
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {svc.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">{svc.title}</h3>
                  <p className="text-xs text-[#9292A3] leading-relaxed mb-3">{svc.description}</p>
                  <p className="text-[11px] text-[#C5C5D0]">
                    {svc.features?.length || 0} listed features
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(svc)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#C5C5D0] hover:text-white"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(svc._id)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Service' : 'Add Service'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Service Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Lucide Icon
              </label>
              <select
                value={form.icon}
                onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              >
                {AVAILABLE_SERVICE_ICONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Description *
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Features (one per line)
            </label>
            <textarea
              rows={4}
              value={form.features}
              onChange={(e) => setForm((p) => ({ ...p, features: e.target.value }))}
              placeholder="Business Websites&#10;Landing Pages&#10;Responsive Architecture"
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-[#C5C5D0]">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="accent-[#6C3BFF]"
              />
              Published
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#9292A3]">Display Order:</span>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                className="w-20 px-3 py-1.5 rounded-lg bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 rounded-xl text-sm text-[#C5C5D0] bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
            >
              {saving ? 'Saving...' : editingId ? 'Update Service' : 'Create Service'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminServicesPage;
