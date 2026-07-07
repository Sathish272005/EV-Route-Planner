import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { routeService } from '../services/routeService';
import api from '../services/api';

const StatCard = ({ label, value, sub, icon, color = 'text-ev-green' }) => (
  <div className="ev-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="ev-label text-xs">{label}</p>
        <p className={`text-3xl font-display font-black ${color}`}>{value}</p>
        {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}
      </div>
      <span className="text-2xl">{icon}</span>
    </div>
  </div>
);

export default function Dashboard() {
  const { user, updateUser } = useAuth();
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    vehicleType: user?.vehicleType || '',
    batteryCapacity: user?.batteryCapacity || 75,
    efficiency: user?.efficiency || 6,
  });

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      const { data } = await routeService.getHistory();
      if (data.success) setRoutes(data.routes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put('/auth/update', profile);
      if (data.success) {
        updateUser(data.user);
        setEditing(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const totalDistance = routes.reduce((sum, r) => sum + (r.distance || 0), 0);
  const totalBattery = routes.reduce((sum, r) => sum + (r.batteryRequired || 0), 0);
  const chargingRoutes = routes.filter(r => r.chargingRequired).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="font-display font-black text-3xl text-white">
          Hello, <span className="neon-text">{user?.name}</span> 👋
        </h1>
        <p className="text-slate-400 mt-1">Here's your EV journey overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Routes" value={routes.length} icon="🗺️" sub="planned trips" />
        <StatCard label="Total Distance" value={`${totalDistance.toFixed(0)}km`} icon="📍" sub="all routes combined" />
        <StatCard label="Battery Used" value={`${totalBattery.toFixed(1)}`} sub="kWh total" icon="⚡" color="text-ev-accent" />
        <StatCard label="Charging Trips" value={chargingRoutes} icon="🔌" sub="required charging" color="text-ev-warn" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle Profile */}
        <div className="ev-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-white text-lg">Vehicle Profile</h2>
            <button
              onClick={() => setEditing(!editing)}
              className="text-xs text-ev-green font-display hover:underline"
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {!editing ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-ev-dark rounded-xl">
                <span className="text-2xl">🚗</span>
                <div>
                  <p className="text-white font-display font-semibold">{user?.vehicleType}</p>
                  <p className="text-slate-400 text-xs">{user?.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-ev-dark rounded-xl p-3 text-center">
                  <p className="text-ev-green font-display font-bold text-xl">{user?.batteryCapacity}</p>
                  <p className="text-slate-500 text-xs">kWh Capacity</p>
                </div>
                <div className="bg-ev-dark rounded-xl p-3 text-center">
                  <p className="text-ev-accent font-display font-bold text-xl">{user?.efficiency}</p>
                  <p className="text-slate-500 text-xs">km/kWh</p>
                </div>
              </div>
              <div className="bg-ev-dark rounded-xl p-3">
                <p className="text-slate-400 text-xs mb-1">Estimated Range</p>
                <p className="text-white font-display font-bold text-lg">
                  {(user?.batteryCapacity * user?.efficiency).toFixed(0)} km
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div>
                <label className="ev-label">Name</label>
                <input type="text" className="ev-input"
                  value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div>
                <label className="ev-label">Vehicle Type</label>
                <input type="text" className="ev-input"
                  value={profile.vehicleType} onChange={e => setProfile(p => ({ ...p, vehicleType: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="ev-label">Battery (kWh)</label>
                  <input type="number" className="ev-input" min="10" max="200"
                    value={profile.batteryCapacity} onChange={e => setProfile(p => ({ ...p, batteryCapacity: e.target.value }))} />
                </div>
                <div>
                  <label className="ev-label">km/kWh</label>
                  <input type="number" className="ev-input" min="1" max="20" step="0.1"
                    value={profile.efficiency} onChange={e => setProfile(p => ({ ...p, efficiency: e.target.value }))} />
                </div>
              </div>
              <button type="submit" className="ev-btn-primary w-full text-sm py-2">Save Profile</button>
            </form>
          )}
        </div>

        {/* Quick Actions */}
        <div className="ev-card">
          <h2 className="font-display font-bold text-white text-lg mb-5">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/planner" className="flex items-center gap-4 p-4 bg-ev-green/10 border border-ev-green/30 rounded-xl hover:bg-ev-green/20 transition-all group">
              <span className="text-2xl group-hover:scale-110 transition-transform">🗺️</span>
              <div>
                <p className="text-white font-display font-semibold">Plan New Route</p>
                <p className="text-ev-green text-xs">Calculate battery & find chargers</p>
              </div>
              <span className="ml-auto text-ev-green">→</span>
            </Link>
            <Link to="/routes" className="flex items-center gap-4 p-4 bg-ev-dark border border-ev-border rounded-xl hover:border-ev-green/50 transition-all group">
              <span className="text-2xl group-hover:scale-110 transition-transform">📊</span>
              <div>
                <p className="text-white font-display font-semibold">View Route History</p>
                <p className="text-slate-400 text-xs">{routes.length} routes saved</p>
              </div>
              <span className="ml-auto text-slate-400">→</span>
            </Link>
          </div>

          {/* Range meter */}
          <div className="mt-5 p-4 bg-ev-dark rounded-xl">
            <p className="ev-label text-xs mb-3">Vehicle Range Capacity</p>
            <div className="h-2 bg-ev-panel rounded-full overflow-hidden">
              <div
                className="h-full bg-ev-green rounded-full"
                style={{ width: '100%', boxShadow: '0 0 10px #00C896' }}
              />
            </div>
            <p className="text-ev-green text-sm font-mono mt-2">
              {(user?.batteryCapacity * user?.efficiency).toFixed(0)} km max range
            </p>
          </div>
        </div>

        {/* Recent Routes */}
        <div className="ev-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-white text-lg">Recent Routes</h2>
            <Link to="/routes" className="text-xs text-ev-green font-display hover:underline">View all</Link>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1,2,3].map(i => <div key={i} className="skeleton h-16 rounded-xl" />)}
            </div>
          ) : routes.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p className="text-3xl mb-2">🗺️</p>
              <p className="text-sm">No routes yet</p>
              <Link to="/planner" className="text-ev-green text-sm mt-2 inline-block hover:underline">Plan your first route →</Link>
            </div>
          ) : (
            <div className="space-y-2">
              {routes.slice(0, 4).map(r => (
                <div key={r._id} className="p-3 bg-ev-dark rounded-xl border border-ev-border">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-display truncate">{r.startLocation?.name} → {r.destination?.name}</p>
                      <p className="text-slate-400 text-xs font-mono mt-0.5">{r.distance} km · {r.batteryRequired} kWh</p>
                    </div>
                    <span className={`text-xs ml-2 ${r.chargingRequired ? 'text-ev-warn' : 'text-ev-green'}`}>
                      {r.chargingRequired ? '⚠' : '✓'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
