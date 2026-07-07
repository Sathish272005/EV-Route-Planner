import { useState, useEffect } from 'react';
import { stationService } from '../services/routeService';

const CHARGER_TYPES = ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger', 'GB/T'];
const AVAILABILITY = ['available', 'occupied', 'offline'];

const emptyForm = {
  stationName: '', latitude: '', longitude: '', address: '',
  chargerType: 'CCS', powerOutput: 50, numberOfConnectors: 2,
  availability: 'available', network: 'Public', pricePerKwh: 0
};

const statusColors = {
  available: 'text-ev-green bg-ev-green/10',
  occupied: 'text-ev-warn bg-ev-warn/10',
  offline: 'text-ev-danger bg-ev-danger/10'
};

export default function AdminPanel() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { loadStations(); }, []);

  const loadStations = async () => {
    try {
      const { data } = await stationService.getAll({ limit: 50 });
      if (data.success) setStations(data.stations);
    } catch {}
    setLoading(false);
  };

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); setError(''); };
  const openEdit = (s) => {
    setEditing(s._id);
    setForm({ ...s });
    setShowForm(true);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing) {
        const { data } = await stationService.update(editing, form);
        if (data.success) {
          setStations(prev => prev.map(s => s._id === editing ? data.station : s));
          setShowForm(false);
        }
      } else {
        const { data } = await stationService.add(form);
        if (data.success) {
          setStations(prev => [data.station, ...prev]);
          setShowForm(false);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save station');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this charging station?')) return;
    try {
      await stationService.delete(id);
      setStations(prev => prev.filter(s => s._id !== id));
    } catch {}
  };

  const handleAvailabilityToggle = async (station) => {
    const next = { available: 'occupied', occupied: 'offline', offline: 'available' }[station.availability];
    try {
      await stationService.update(station._id, { availability: next });
      setStations(prev => prev.map(s => s._id === station._id ? { ...s, availability: next } : s));
    } catch {}
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-black text-3xl text-white">Admin Panel</h1>
          <p className="text-slate-400 mt-1">Manage EV charging stations</p>
        </div>
        <button onClick={openAdd} className="ev-btn-primary flex items-center gap-2 text-sm">
          + Add Station
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Stations', value: stations.length, color: 'text-white' },
          { label: 'Available', value: stations.filter(s => s.availability === 'available').length, color: 'text-ev-green' },
          { label: 'Offline', value: stations.filter(s => s.availability === 'offline').length, color: 'text-ev-danger' },
        ].map(({ label, value, color }) => (
          <div key={label} className="ev-card text-center">
            <p className={`text-3xl font-display font-black ${color}`}>{value}</p>
            <p className="text-slate-400 text-sm mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Station list */}
        <div className="lg:col-span-2 ev-card">
          <h2 className="font-display font-bold text-white mb-4">All Stations</h2>
          {loading ? (
            <div className="space-y-2">
              {[1,2,3,4,5].map(i => <div key={i} className="skeleton h-16 rounded-xl" />)}
            </div>
          ) : (
            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
              {stations.map(station => (
                <div key={station._id} className="flex items-center gap-3 p-3 bg-ev-dark rounded-xl border border-ev-border hover:border-ev-green/30 transition-all">
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-display font-semibold truncate">{station.stationName}</p>
                    <p className="text-slate-400 text-xs font-mono">{station.chargerType} · {station.powerOutput} kW · {station.numberOfConnectors} ports</p>
                  </div>
                  <button
                    onClick={() => handleAvailabilityToggle(station)}
                    className={`text-xs px-2 py-1 rounded-lg font-display capitalize cursor-pointer transition-all hover:scale-105 ${statusColors[station.availability]}`}
                  >
                    {station.availability}
                  </button>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(station)}
                      className="text-xs text-slate-400 hover:text-ev-accent px-2 py-1 hover:bg-ev-accent/10 rounded transition-all">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(station._id)}
                      className="text-xs text-slate-400 hover:text-ev-danger px-2 py-1 hover:bg-ev-danger/10 rounded transition-all">
                      Del
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add/Edit form */}
        <div className="ev-card">
          <h2 className="font-display font-bold text-white mb-4">
            {showForm ? (editing ? '✏ Edit Station' : '+ New Station') : 'Station Form'}
          </h2>

          {!showForm ? (
            <div className="text-center py-8 text-slate-500">
              <p className="text-3xl mb-2">🔌</p>
              <p className="text-sm">Click "+ Add Station" or edit an existing station</p>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {error && (
                <div className="bg-ev-danger/10 border border-ev-danger/30 rounded-xl px-3 py-2 text-ev-danger text-xs font-display">
                  ⚠ {error}
                </div>
              )}

              <div>
                <label className="ev-label">Station Name</label>
                <input type="text" className="ev-input text-sm" value={form.stationName} onChange={set('stationName')} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="ev-label">Latitude</label>
                  <input type="number" step="any" className="ev-input text-sm" value={form.latitude} onChange={set('latitude')} required />
                </div>
                <div>
                  <label className="ev-label">Longitude</label>
                  <input type="number" step="any" className="ev-input text-sm" value={form.longitude} onChange={set('longitude')} required />
                </div>
              </div>
              <div>
                <label className="ev-label">Address</label>
                <input type="text" className="ev-input text-sm" value={form.address} onChange={set('address')} />
              </div>
              <div>
                <label className="ev-label">Charger Type</label>
                <select className="ev-input text-sm" value={form.chargerType} onChange={set('chargerType')}>
                  {CHARGER_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="ev-label">Power (kW)</label>
                  <input type="number" className="ev-input text-sm" min="3.7" max="500"
                    value={form.powerOutput} onChange={set('powerOutput')} required />
                </div>
                <div>
                  <label className="ev-label">Connectors</label>
                  <input type="number" className="ev-input text-sm" min="1" max="20"
                    value={form.numberOfConnectors} onChange={set('numberOfConnectors')} />
                </div>
              </div>
              <div>
                <label className="ev-label">Network</label>
                <input type="text" className="ev-input text-sm" value={form.network} onChange={set('network')} />
              </div>
              <div>
                <label className="ev-label">Availability</label>
                <select className="ev-input text-sm" value={form.availability} onChange={set('availability')}>
                  {AVAILABILITY.map(a => <option key={a} value={a} className="capitalize">{a}</option>)}
                </select>
              </div>
              <div>
                <label className="ev-label">Price/kWh (₹)</label>
                <input type="number" className="ev-input text-sm" min="0"
                  value={form.pricePerKwh} onChange={set('pricePerKwh')} />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={saving} className="ev-btn-primary flex-1 text-sm py-2 flex items-center justify-center gap-2">
                  {saving ? <><div className="w-4 h-4 border-2 border-ev-dark border-t-transparent rounded-full animate-spin" /> Saving...</> : (editing ? 'Update' : 'Add Station')}
                </button>
                <button type="button" onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-sm text-slate-400 border border-ev-border rounded-xl hover:border-ev-danger hover:text-ev-danger transition-all">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
