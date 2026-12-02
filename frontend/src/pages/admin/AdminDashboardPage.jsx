import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Inbox,
  Sparkles,
  Clock,
  CheckCircle2,
  FolderKanban,
  ArrowRight,
} from 'lucide-react';
import api from '../../utils/api';
import SEO from '../../utils/seo';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const STATUS_BADGE = {
  New: 'bg-[#6C3BFF]/25 text-[#9B72FF] border-[#9B72FF]/40',
  Contacted: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'In Progress': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Cancelled: 'bg-red-500/15 text-red-300 border-red-500/30',
};

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await api.get('/enquiries/stats');
        setStats(res.data?.data || null);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard overview.');
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard metrics..." />;

  const cards = [
    {
      label: 'Total Enquiries',
      value: stats?.totalEnquiries ?? 0,
      icon: Inbox,
      to: '/admin/enquiries',
    },
    {
      label: 'New Enquiries',
      value: stats?.newEnquiries ?? 0,
      icon: Sparkles,
      to: '/admin/enquiries',
    },
    {
      label: 'In Progress',
      value: stats?.inProgressProjects ?? 0,
      icon: Clock,
      to: '/admin/enquiries',
    },
    {
      label: 'Completed Projects',
      value: stats?.completedProjects ?? 0,
      icon: CheckCircle2,
      to: '/admin/enquiries',
    },
    {
      label: 'Total Portfolio Projects',
      value: stats?.totalPortfolioProjects ?? 0,
      icon: FolderKanban,
      to: '/admin/portfolio',
    },
  ];

  return (
    <>
      <SEO title="Admin Dashboard" />
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Dashboard Overview
          </h1>
          <p className="text-sm text-[#9292A3] mt-1">
            Live metrics across studio enquiries and portfolio items in MongoDB.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                to={card.to}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9292A3]">{card.label}</span>
                  <div className="p-2 rounded-lg bg-[#6C3BFF]/20 border border-[#9B72FF]/30">
                    <Icon className="w-4 h-4 text-[#9B72FF]" />
                  </div>
                </div>
                <div className="font-display text-3xl font-bold text-white">{card.value}</div>
              </Link>
            );
          })}
        </div>

        {/* Recent Enquiries */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">Recent Enquiries</h2>
            <Link
              to="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B72FF] hover:text-white"
            >
              Manage All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {!stats?.recentEnquiries?.length ? (
            <p className="text-sm text-[#9292A3] py-6 text-center">
              No enquiries submitted yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase text-[#9292A3]">
                    <th className="py-3 pr-4">Client</th>
                    <th className="py-3 pr-4">Service</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {stats.recentEnquiries.map((enq) => (
                    <tr key={enq._id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 pr-4">
                        <div className="font-medium text-white">{enq.name}</div>
                        <div className="text-xs text-[#9292A3]">{enq.email}</div>
                      </td>
                      <td className="py-3.5 pr-4 text-[#C5C5D0]">{enq.service}</td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            STATUS_BADGE[enq.status] || 'bg-white/10 text-white border-white/10'
                          }`}
                        >
                          {enq.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-xs text-[#9292A3]">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboardPage;
