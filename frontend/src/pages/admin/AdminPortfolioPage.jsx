import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Eye, EyeOff, Star, X } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SampleBadge from '../../components/common/SampleBadge';

const CATEGORIES = ['Websites', 'Posters', 'Logos', 'Photo Editing', 'Video Editing'];

const EMPTY_FORM = {
  title: '',
  category: 'Websites',
  description: '',
  thumbnail: { url: '', publicId: '' },
  gallery: [],
  tools: '',
  featured: false,
  published: true,
  isSample: false,
  liveUrl: '',
};

export const AdminPortfolioPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchItems = async () => {
    try {
      const res = await api.get('/portfolio?includeDrafts=true');
      setItems(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load portfolio items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      category: item.category || 'Websites',
      description: item.description || '',
      thumbnail: item.thumbnail || { url: '', publicId: '' },
      gallery: item.gallery || [],
      tools: (item.tools || []).join(', '),
      featured: Boolean(item.featured),
      published: Boolean(item.published),
      isSample: Boolean(item.isSample),
      liveUrl: item.liveUrl || '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleThumbnailUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    const data = new FormData();
    data.append('image', file);
    data.append('folder', 'ryvojex/portfolio');
    try {
      const res = await api.post('/upload/single', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm((prev) => ({
        ...prev,
        thumbnail: { url: res.data.data.url, publicId: res.data.data.publicId },
      }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Cloudinary upload failed. Verify Cloudinary credentials in backend/.env or enter an image URL.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    const data = new FormData();
    files.forEach((f) => data.append('images', f));
    data.append('folder', 'ryvojex/portfolio');
    try {
      const res = await api.post('/upload/multiple', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploaded = (res.data?.data || []).map((img) => ({
        url: img.url,
        publicId: img.publicId,
      }));
      setForm((prev) => ({ ...prev, gallery: [...prev.gallery, ...uploaded] }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Gallery upload failed. Verify Cloudinary credentials in backend/.env.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.thumbnail?.url?.trim()) {
      setError('Thumbnail image URL is required.');
      return;
    }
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
        await api.put(`/portfolio/${editingId}`, payload);
      } else {
        await api.post('/portfolio', payload);
      }
      setModalOpen(false);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save portfolio project.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item) => {
    try {
      await api.put(`/portfolio/${item._id}`, { published: !item.published });
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this portfolio project permanently?')) return;
    try {
      await api.delete(`/portfolio/${id}`);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete project.');
    }
  };

  return (
    <>
      <SEO title="Manage Portfolio" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Portfolio Management</h1>
            <p className="text-sm text-[#9292A3]">
              Add, edit, upload Cloudinary visuals, and publish or unpublish showcase projects.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        </div>

        {error && !modalOpen && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading portfolio..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#08080D]">
                    <img
                      src={item.thumbnail?.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#6C3BFF]/85 text-white">
                        {item.category}
                      </span>
                      {item.isSample && <SampleBadge label="Sample" />}
                      {!item.published && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-zinc-800 text-zinc-300 border border-white/15">
                          Draft
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-white truncate">{item.title}</h3>
                      {item.featured && <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />}
                    </div>
                    <p className="text-xs text-[#9292A3] line-clamp-2">{item.description}</p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleTogglePublished(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5C5D0] hover:text-white"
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

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#C5C5D0] hover:text-white"
                      aria-label="Edit project"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300"
                      aria-label="Delete project"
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
        title={editingId ? 'Edit Portfolio Project' : 'Add Portfolio Project'}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Project Title *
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
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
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
              rows={4}
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          {/* Thumbnail Upload or URL */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#C5C5D0]">
              Thumbnail Image (Upload via Cloudinary or provide URL) *
            </label>
            <div className="flex flex-wrap gap-3 items-center">
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#6C3BFF]/20 border border-[#9B72FF]/40 text-white cursor-pointer hover:bg-[#6C3BFF]/30">
                <Upload className="w-4 h-4" />
                {uploading ? 'Uploading...' : 'Upload Thumbnail'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleThumbnailUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
              <input
                type="text"
                placeholder="Or paste image URL (e.g. https://... or /samples/...)"
                value={form.thumbnail?.url || ''}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    thumbnail: { ...p.thumbnail, url: e.target.value },
                  }))
                }
                className="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          {/* Gallery Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#C5C5D0]">
              Gallery Images (Optional)
            </label>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/5 border border-white/15 text-[#C5C5D0] cursor-pointer hover:text-white">
              <Upload className="w-4 h-4" />
              Upload Gallery Images
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
            {form.gallery?.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {form.gallery.map((img, i) => (
                  <div key={i} className="relative w-20 h-16 rounded-lg overflow-hidden border border-white/15">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          gallery: p.gallery.filter((_, idx) => idx !== i),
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Tools Used (comma-separated)
              </label>
              <input
                type="text"
                placeholder="React, Tailwind CSS, Photoshop"
                value={form.tools}
                onChange={(e) => setForm((p) => ({ ...p, tools: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Live URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={form.liveUrl}
                onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1 text-sm text-[#C5C5D0]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="accent-[#6C3BFF]"
              />
              Published
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                className="accent-[#6C3BFF]"
              />
              Featured on Home
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isSample}
                onChange={(e) => setForm((p) => ({ ...p, isSample: e.target.checked }))}
                className="accent-[#6C3BFF]"
              />
              Label as Sample Work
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
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminPortfolioPage;
