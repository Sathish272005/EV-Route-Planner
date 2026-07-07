import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      if (data.success) navigate('/dashboard');
      else setError(data.message || 'Login failed');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ev-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-ev-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-ev-green rounded-xl flex items-center justify-center text-ev-dark font-bold">⚡</div>
            <span className="font-display font-bold text-white text-xl">EV<span className="text-ev-green">Route</span></span>
          </Link>
          <h1 className="font-display font-black text-3xl text-white">Welcome back</h1>
          <p className="text-slate-400 mt-2">Sign in to plan your next trip</p>
        </div>

        {/* Form */}
        <div className="ev-card">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-ev-danger/10 border border-ev-danger/30 rounded-xl px-4 py-3 text-ev-danger text-sm font-display">
                ⚠ {error}
              </div>
            )}

            <div>
              <label className="ev-label">Email</label>
              <input
                type="email"
                className="ev-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="ev-label">Password</label>
              <input
                type="password"
                className="ev-input"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="ev-btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-5 h-5 border-2 border-ev-dark border-t-transparent rounded-full animate-spin" /> Signing in...</>
              ) : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-ev-green hover:underline font-display font-medium">
              Register free
            </Link>
          </p>
        </div>

        {/* Demo credentials hint */}
        <div className="mt-4 p-3 bg-ev-accent/5 border border-ev-accent/20 rounded-xl text-center">
          <p className="text-xs text-slate-500 font-mono">
            Admin demo: admin@ev.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
