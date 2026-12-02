import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Star, Eye, EyeOff } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SampleBadge from '../../components/common/SampleBadge';

const EMPTY_TESTIMONIAL = {
  clientName: '',
  clientRole: '',
  content: '',
  rating: 5,
  published: true,
  isSample: false,
};

export const AdminTestimonialsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_TESTIMONIAL);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchItems = async () => {
    try {
      const res = await api.get('/testimonials?includeDrafts=true');
      setItems(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load testimonials.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_TESTIMONIAL);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      clientName: item.clientName || '',
      clientRole: item.clientRole || '',
      content: item.content || '',
      rating: item.rating || 5,
      published: Boolean(item.published),
      isSample: Boolean(item.isSample),
    });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await api.put(`/testimonials/${editingId}`, form);
      } else {
        await api.post('/testimonials', form);
      }
      setModalOpen(false);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item) => {
    try {
      await api.put(`/testimonials/${item._id}`, { published: !item.published });
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await api.delete(`/testimonials/${id}`);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete testimonial.');
    }
  };

  return (
    <>
      <SEO title="Manage Testimonials" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Testimonial Management</h1>
            <p className="text-sm text-[#9292A3]">
              Add genuine client reviews, edit entries, and toggle visibility on the public site.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
          >
            <Plus className="w-4 h-4" />
            Add Testimonial
          </button>
        </div>

        {error && !modalOpen && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading testimonials..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < item.rating ? 'text-[#9B72FF] fill-[#9B72FF]' : 'text-white/20'
                          }`}
                        />
                      ))}
                    </div>
                    {item.isSample && <SampleBadge label="Sample" />}
                  </div>

                  <p className="text-sm text-[#C5C5D0] leading-relaxed">“{item.content}”</p>

                  <div>
                    <div className="font-semibold text-white text-sm">{item.clientName}</div>
                    <div className="text-xs text-[#9292A3]">{item.clientRole}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleTogglePublished(item)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#C5C5D0] hover:text-white"
                  >
                    {item.published ? (
                      <>
                        <Eye className="w-4 h-4 text-emerald-400" /> Published
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4 text-[#9292A3]" /> Unpublished
                      </>
                    )}
                  </button>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#C5C5D0]"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Testimonial' : 'Add Testimonial'}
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
                Client Name *
              </label>
              <input
                type="text"
                required
                value={form.clientName}
                onChange={(e) => setForm((p) => ({ ...p, clientName: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Client Role / Company *
              </label>
              <input
                type="text"
                required
                value={form.clientRole}
                onChange={(e) => setForm((p) => ({ ...p, clientRole: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Review Content *
            </label>
            <textarea
              rows={4}
              required
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#C5C5D0]">
            <div>
              <label className="text-xs mr-2">Rating:</label>
              <select
                value={form.rating}
                onChange={(e) => setForm((p) => ({ ...p, rating: Number(e.target.value) }))}
                className="px-3 py-1.5 rounded-lg bg-[#08080D] border border-white/15 text-sm text-white"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
            </div>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="accent-[#6C3BFF]"
              />
              Published
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isSample}
                onChange={(e) => setForm((p) => ({ ...p, isSample: e.target.checked }))}
                className="accent-[#6C3BFF]"
              />
              Sample Placeholder
            </label>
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
              {saving ? 'Saving...' : editingId ? 'Update Testimonial' : 'Create Testimonial'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminTestimonialsPage;
