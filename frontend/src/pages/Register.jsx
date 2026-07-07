import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const vehicleTypes = ['Electric Car', 'Electric SUV', 'Electric Truck', 'Electric Bike', 'Electric Van'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    vehicleType: 'Electric Car', batteryCapacity: 75, efficiency: 6
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const data = await register(form);
      if (data.success) navigate('/dashboard');
      else setError(data.message || 'Registration failed');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-ev-green/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-ev-green rounded-xl flex items-center justify-center text-ev-dark font-bold">⚡</div>
            <span className="font-display font-bold text-white text-xl">EV<span className="text-ev-green">Route</span></span>
          </Link>
          <h1 className="font-display font-black text-3xl text-white">Create account</h1>
          <p className="text-slate-400 mt-2">Set up your EV profile to get started</p>
        </div>

        <div className="ev-card">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-ev-danger/10 border border-ev-danger/30 rounded-xl px-4 py-3 text-ev-danger text-sm font-display">
                ⚠ {error}
              </div>
            )}

            <div>
              <label className="ev-label">Full Name</label>
              <input type="text" className="ev-input" placeholder="Your name"
                value={form.name} onChange={set('name')} required />
            </div>

            <div>
              <label className="ev-label">Email</label>
              <input type="email" className="ev-input" placeholder="you@example.com"
                value={form.email} onChange={set('email')} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="ev-label">Password</label>
                <input type="password" className="ev-input" placeholder="Min 6 chars"
                  value={form.password} onChange={set('password')} required minLength="6" />
              </div>
              <div>
                <label className="ev-label">Confirm</label>
                <input type="password" className="ev-input" placeholder="Repeat"
                  value={form.confirmPassword} onChange={set('confirmPassword')} required />
              </div>
            </div>

            <div className="border-t border-ev-border pt-5">
              <p className="text-ev-green font-display font-semibold text-sm mb-4">🚗 Vehicle Profile</p>

              <div>
                <label className="ev-label">Vehicle Type</label>
                <select className="ev-input" value={form.vehicleType} onChange={set('vehicleType')}>
                  {vehicleTypes.map(v => <option key={v}>{v}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="ev-label">Battery (kWh)</label>
                  <input type="number" className="ev-input" min="10" max="200"
                    value={form.batteryCapacity} onChange={set('batteryCapacity')} />
                </div>
                <div>
                  <label className="ev-label">Efficiency (km/kWh)</label>
                  <input type="number" className="ev-input" min="1" max="20" step="0.1"
                    value={form.efficiency} onChange={set('efficiency')} />
                </div>
              </div>
            </div>

            <button type="submit" disabled={loading} className="ev-btn-primary w-full flex items-center justify-center gap-2">
              {loading ? (
                <><div className="w-5 h-5 border-2 border-ev-dark border-t-transparent rounded-full animate-spin" /> Creating account...</>
              ) : 'Create Account ⚡'}
            </button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Already registered?{' '}
            <Link to="/login" className="text-ev-green hover:underline font-display font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
