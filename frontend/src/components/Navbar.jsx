import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavLink = ({ to, label, icon }) => {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link
      to={to}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-display font-medium text-sm transition-all duration-200 ${
        active
          ? 'bg-ev-green/10 text-ev-green neon-text'
          : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <span>{icon}</span>
      {label}
    </Link>
  );
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-panel border-b border-ev-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-ev-green rounded-lg flex items-center justify-center text-ev-dark font-bold text-sm">
            ⚡
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">
            EV<span className="text-ev-green">Route</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/dashboard" label="Dashboard" icon="◈" />
          <NavLink to="/planner" label="Plan Route" icon="◎" />
          <NavLink to="/routes" label="Saved Routes" icon="◉" />
          {user?.role === 'admin' && <NavLink to="/admin" label="Admin" icon="⬡" />}
        </div>

        {/* User */}
        <div className="hidden md:flex items-center gap-3">
          <div className="text-right">
            <p className="text-white text-sm font-display font-medium">{user?.name}</p>
            <p className="text-ev-green text-xs font-mono">{user?.batteryCapacity} kWh · {user?.vehicleType}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-display text-slate-400 hover:text-ev-danger border border-ev-border hover:border-ev-danger rounded-lg transition-all duration-200"
          >
            Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-slate-400" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-ev-border px-4 py-3 flex flex-col gap-2">
          <NavLink to="/dashboard" label="Dashboard" icon="◈" />
          <NavLink to="/planner" label="Plan Route" icon="◎" />
          <NavLink to="/routes" label="Saved Routes" icon="◉" />
          {user?.role === 'admin' && <NavLink to="/admin" label="Admin" icon="⬡" />}
          <button onClick={handleLogout} className="text-left px-4 py-2 text-ev-danger font-display text-sm">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
