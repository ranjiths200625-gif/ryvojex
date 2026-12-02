import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Eye, EyeOff, X } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SampleBadge from '../../components/common/SampleBadge';

const EMPTY_CASE_STUDY = {
  title: '',
  category: 'Websites',
  overview: '',
  requirements: '',
  approach: '',
  designProcess: '',
  outcome: '',
  images: [],
  tools: '',
  isSample: false,
  published: true,
};

export const AdminCaseStudiesPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CASE_STUDY);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchItems = async () => {
    try {
      const res = await api.get('/case-studies?includeDrafts=true');
      setItems(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load case studies.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_CASE_STUDY);
    setImageUrlInput('');
    setError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      category: item.category || 'Websites',
      overview: item.overview || '',
      requirements: item.requirements || '',
      approach: item.approach || '',
      designProcess: item.designProcess || '',
      outcome: item.outcome || '',
      images: item.images || [],
      tools: (item.tools || []).join(', '),
      isSample: Boolean(item.isSample),
      published: Boolean(item.published),
    });
    setImageUrlInput('');
    setError('');
    setModalOpen(true);
  };

  const handleImagesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    const data = new FormData();
    files.forEach((f) => data.append('images', f));
    data.append('folder', 'ryvojex/case-studies');
    try {
      const res = await api.post('/upload/multiple', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploaded = (res.data?.data || []).map((img) => ({
        url: img.url,
        publicId: img.publicId,
        caption: '',
      }));
      setForm((prev) => ({ ...prev, images: [...prev.images, ...uploaded] }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Upload failed. Check Cloudinary credentials in backend/.env or paste an image URL.'
      );
    } finally {
      setUploading(false);
    }
  };

  const addImageByUrl = () => {
    if (!imageUrlInput.trim()) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, { url: imageUrlInput.trim(), publicId: '', caption: '' }],
    }));
    setImageUrlInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      ...form,
      tools: form.tools
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await api.put(`/case-studies/${editingId}`, payload);
      } else {
        await api.post('/case-studies', payload);
      }
      setModalOpen(false);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save case study.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item) => {
    try {
      await api.put(`/case-studies/${item._id}`, { published: !item.published });
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this case study permanently?')) return;
    try {
      await api.delete(`/case-studies/${id}`);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete case study.');
    }
  };

  return (
    <>
      <SEO title="Manage Case Studies" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Case Study Management</h1>
            <p className="text-sm text-[#9292A3]">
              Publish deep-dive project stories with process visuals and outcomes.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
          >
            <Plus className="w-4 h-4" />
            Add Case Study
          </button>
        </div>

        {error && !modalOpen && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading case studies..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#6C3BFF]/25 text-[#9B72FF]">
                      {item.category}
                    </span>
                    {item.isSample && <SampleBadge label="Sample" />}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-[#9292A3] line-clamp-3">{item.overview}</p>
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
        title={editingId ? 'Edit Case Study' : 'Add Case Study'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              >
                {['Websites', 'Posters', 'Logos', 'Photo Editing', 'Video Editing'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">Overview *</label>
            <textarea
              rows={2}
              required
              value={form.overview}
              onChange={(e) => setForm((p) => ({ ...p, overview: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Client Requirements *
            </label>
            <textarea
              rows={2}
              required
              value={form.requirements}
              onChange={(e) => setForm((p) => ({ ...p, requirements: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Creative Approach *
            </label>
            <textarea
              rows={2}
              required
              value={form.approach}
              onChange={(e) => setForm((p) => ({ ...p, approach: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Design Process
            </label>
            <textarea
              rows={2}
              value={form.designProcess}
              onChange={(e) => setForm((p) => ({ ...p, designProcess: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Final Outcome *
            </label>
            <textarea
              rows={2}
              required
              value={form.outcome}
              onChange={(e) => setForm((p) => ({ ...p, outcome: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          {/* Images */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#C5C5D0]">
              Case Study Images
            </label>
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#6C3BFF]/20 border border-[#9B72FF]/40 text-white cursor-pointer">
                <Upload className="w-4 h-4" />
                {uploading ? 'Uploading...' : 'Upload via Cloudinary'}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImagesUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
              <input
                type="text"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste image URL"
                className="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-[#08080D] border border-white/15 text-xs text-white"
              />
              <button
                type="button"
                onClick={addImageByUrl}
                className="px-3 py-2 rounded-xl text-xs bg-white/10 text-white"
              >
                Add URL
              </button>
            </div>
            {form.images?.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {form.images.map((img, idx) => (
                  <div key={idx} className="relative w-24 h-16 rounded-lg overflow-hidden border border-white/15">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          images: p.images.filter((_, i) => i !== idx),
                        }))
                      }
                      className="absolute top-1 right-1 p-0.5 rounded-full bg-black/80 text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
              Tools Used (comma-separated)
            </label>
            <input
              type="text"
              value={form.tools}
              onChange={(e) => setForm((p) => ({ ...p, tools: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#C5C5D0]">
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
              Sample Case Study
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
              disabled={saving || uploading}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
            >
              {saving ? 'Saving...' : editingId ? 'Update Case Study' : 'Create Case Study'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminCaseStudiesPage;
