import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SEO from '../../utils/seo';
import BrandLogo from '../../components/common/BrandLogo';

export const AdminLoginPage = () => {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(identifier, password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Admin Login" />
      <div className="min-h-screen bg-[#08080D] flex items-center justify-center p-4 relative overflow-hidden">
        <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#6C3BFF]/20 blur-[150px]" />

        <div className="w-full max-w-md relative z-10 space-y-6">
          <div className="text-center">
            <div className="inline-block mb-4">
              <BrandLogo size="lg" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white">Studio Admin Login</h1>
            <p className="text-sm text-[#9292A3] mt-1">
              Sign in with your authorized RYVOJEX administrator credentials.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5 border-[#9B72FF]/35"
          >
            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2.5 text-sm text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Email or Username
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter admin email or username"
                className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C5C5D0] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/15 text-sm text-white placeholder-[#9292A3] focus:outline-none focus:border-[#9B72FF]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] shadow-[0_0_25px_rgba(108,59,255,0.4)] hover:shadow-[0_0_35px_rgba(155,114,255,0.6)] disabled:opacity-60 transition-all"
            >
              <Lock className="w-4 h-4" />
              {submitting ? 'Signing In...' : 'Sign In to Console'}
            </button>
          </form>

          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#9292A3] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginPage;
