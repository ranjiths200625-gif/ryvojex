import { useEffect, useState, useCallback } from 'react';
import { Search, Eye, Trash2, MessageCircle } from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const STATUSES = ['All', 'New', 'Contacted', 'In Progress', 'Completed', 'Cancelled'];
const SERVICE_FILTERS = [
  'All',
  'Website Development',
  'Poster Design',
  'Logo Design',
  'Photo Editing',
  'Video Editing',
];

export const AdminEnquiriesPage = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('New');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const { settings } = useSettings();

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (serviceFilter !== 'All') params.set('service', serviceFilter);
      if (statusFilter !== 'All') params.set('status', statusFilter);

      const res = await api.get(`/enquiries?${params.toString()}`);
      setEnquiries(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, [search, serviceFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(loadEnquiries, 250);
    return () => clearTimeout(timer);
  }, [loadEnquiries]);

  const openDetails = (enq) => {
    setSelected(enq);
    setEditStatus(enq.status);
    setEditNotes(enq.adminNotes || '');
  };

  const handleSaveDetails = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await api.put(`/enquiries/${selected._id}`, {
        status: editStatus,
        adminNotes: editNotes,
      });
      setSelected(null);
      await loadEnquiries();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update enquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    try {
      await api.delete(`/enquiries/${id}`);
      if (selected?._id === id) setSelected(null);
      await loadEnquiries();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete enquiry.');
    }
  };

  return (
    <>
      <SEO title="Manage Enquiries" />
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Enquiry Management</h1>
          <p className="text-sm text-[#9292A3]">
            Search customers, filter by service or status, track progress, and record internal notes.
          </p>
        </div>

        {/* Filters */}
        <div className="glass-panel rounded-2xl p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#9292A3] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search name, email, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
            />
          </div>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
          >
            {SERVICE_FILTERS.map((s) => (
              <option key={s} value={s}>
                Service: {s}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                Status: {st}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading enquiries..." />
        ) : enquiries.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-[#9292A3]">
            No matching enquiries found.
          </div>
        ) : (
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase text-[#9292A3] bg-white/[0.02]">
                    <th className="py-3.5 px-5">Customer</th>
                    <th className="py-3.5 px-5">Service</th>
                    <th className="py-3.5 px-5">Budget</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5">Date</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {enquiries.map((enq) => (
                    <tr key={enq._id} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-5">
                        <div className="font-semibold text-white">{enq.name}</div>
                        <div className="text-xs text-[#9292A3]">
                          {enq.email} • {enq.phone}
                        </div>
                      </td>
                      <td className="py-4 px-5 text-[#C5C5D0]">{enq.service}</td>
                      <td className="py-4 px-5 text-[#9292A3]">{enq.budget || '—'}</td>
                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#6C3BFF]/20 text-[#9B72FF] border border-[#9B72FF]/35">
                          {enq.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#9292A3]">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-5 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openDetails(enq)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-white"
                        >
                          <Eye className="w-3.5 h-3.5" /> Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(enq._id)}
                          className="inline-flex items-center p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={`Enquiry from ${selected?.name || ''}`}
      >
        {selected && (
          <form onSubmit={handleSaveDetails} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#08080D] p-4 rounded-2xl border border-white/10">
              <div>
                <span className="text-xs text-[#9292A3]">Email</span>
                <p className="text-white font-medium">{selected.email}</p>
              </div>
              <div>
                <span className="text-xs text-[#9292A3]">WhatsApp / Phone</span>
                <p className="text-white font-medium">{selected.phone}</p>
              </div>
              <div>
                <span className="text-xs text-[#9292A3]">Service</span>
                <p className="text-[#9B72FF] font-semibold">{selected.service}</p>
              </div>
              <div>
                <span className="text-xs text-[#9292A3]">Budget</span>
                <p className="text-white">{selected.budget || 'Not specified'}</p>
              </div>
            </div>

            <div>
              <span className="text-xs uppercase tracking-wider text-[#9292A3]">
                Client Message
              </span>
              <div className="mt-1.5 p-4 rounded-xl bg-[#08080D] border border-white/10 text-sm text-[#C5C5D0] whitespace-pre-line">
                {selected.message}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                  Update Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
                >
                  {STATUSES.filter((s) => s !== 'All').map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <a
                  href={buildWhatsAppUrl(selected.phone || settings.whatsapp, {
                    customerName: selected.name,
                    service: selected.service,
                    requirements: `Following up on your RYVOJEX enquiry regarding ${selected.service}.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-[#25D366]/15 border border-[#25D366]/50"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Message Client on WhatsApp
                </a>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Add private notes, quote sent, follow-up dates..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-5 py-2.5 rounded-xl text-sm text-[#C5C5D0] bg-white/5"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};

export default AdminEnquiriesPage;
