import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { geocodeLocation } from '../services/routeService';

export default function RouteForm({ onCalculate, loading }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    startQuery: '',
    destQuery: '',
    batteryCapacity: user?.batteryCapacity || 75,
    efficiency: user?.efficiency || 6,
    currentBattery: 100,
  });
  const [startLocation, setStartLocation] = useState(null);
  const [destination, setDestination] = useState(null);
  const [startSuggestions, setStartSuggestions] = useState([]);
  const [destSuggestions, setDestSuggestions] = useState([]);
  const [geocoding, setGeocoding] = useState({ start: false, dest: false });
  const startTimer = useRef(null);
  const destTimer = useRef(null);

  const handleGeocode = (query, type) => {
    const setter = type === 'start' ? setStartSuggestions : setDestSuggestions;
    const timer = type === 'start' ? startTimer : destTimer;

    clearTimeout(timer.current);
    if (query.length < 3) { setter([]); return; }

    setGeocoding(g => ({ ...g, [type]: true }));
    timer.current = setTimeout(async () => {
      try {
        const results = await geocodeLocation(query);
        setter(results.slice(0, 4));
      } catch {
        setter([]);
      } finally {
        setGeocoding(g => ({ ...g, [type]: false }));
      }
    }, 500);
  };

  const handleStartChange = (e) => {
    setForm(f => ({ ...f, startQuery: e.target.value }));
    setStartLocation(null);
    handleGeocode(e.target.value, 'start');
  };

  const handleDestChange = (e) => {
    setForm(f => ({ ...f, destQuery: e.target.value }));
    setDestination(null);
    handleGeocode(e.target.value, 'dest');
  };

  const selectSuggestion = (item, type) => {
    if (type === 'start') {
      setStartLocation(item);
      setForm(f => ({ ...f, startQuery: item.name.split(',')[0] }));
      setStartSuggestions([]);
    } else {
      setDestination(item);
      setForm(f => ({ ...f, destQuery: item.name.split(',')[0] }));
      setDestSuggestions([]);
    }
  };

  const handleSubmit = () => {
    if (!startLocation || !destination) {
      alert('Please select locations from the suggestions');
      return;
    }
    onCalculate({
      startLocation: { ...startLocation, name: form.startQuery },
      destination: { ...destination, name: form.destQuery },
      batteryCapacity: parseFloat(form.batteryCapacity),
      efficiency: parseFloat(form.efficiency),
      currentBatteryPercent: parseFloat(form.currentBattery),
    });
  };

  return (
    <div className="space-y-5">
      {/* Start Location */}
      <div className="relative">
        <label className="ev-label">Start Location</label>
        <div className="relative">
          <input
            className={`ev-input ${startLocation ? 'border-ev-green' : ''}`}
            value={form.startQuery}
            onChange={handleStartChange}
            placeholder="e.g. Mumbai, Maharashtra"
          />
          {geocoding.start && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-ev-green border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {startLocation && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-ev-green text-sm">✓</div>
          )}
        </div>
        {startSuggestions.length > 0 && (
          <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-ev-card border border-ev-border rounded-xl overflow-hidden shadow-2xl">
            {startSuggestions.map((s, i) => (
              <button
                key={i}
                className="w-full text-left px-4 py-3 hover:bg-ev-green/10 text-sm border-b border-ev-border last:border-0 transition-colors"
                onClick={() => selectSuggestion(s, 'start')}
              >
                <span className="text-ev-green mr-2">📍</span>
                <span className="text-slate-300">{s.name.split(',').slice(0, 3).join(',')}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Destination */}
      <div className="relative">
        <label className="ev-label">Destination</label>
        <div className="relative">
          <input
            className={`ev-input ${destination ? 'border-ev-accent' : ''}`}
            value={form.destQuery}
            onChange={handleDestChange}
            placeholder="e.g. Pune, Maharashtra"
          />
          {geocoding.dest && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-ev-accent border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {destination && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-ev-accent text-sm">✓</div>
          )}
        </div>
        {destSuggestions.length > 0 && (
          <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-ev-card border border-ev-border rounded-xl overflow-hidden shadow-2xl">
            {destSuggestions.map((s, i) => (
              <button
                key={i}
                className="w-full text-left px-4 py-3 hover:bg-ev-accent/10 text-sm border-b border-ev-border last:border-0 transition-colors"
                onClick={() => selectSuggestion(s, 'dest')}
              >
                <span className="text-ev-accent mr-2">🏁</span>
                <span className="text-slate-300">{s.name.split(',').slice(0, 3).join(',')}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Battery + Efficiency */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="ev-label">Battery Capacity (kWh)</label>
          <input
            type="number"
            className="ev-input"
            value={form.batteryCapacity}
            onChange={e => setForm(f => ({ ...f, batteryCapacity: e.target.value }))}
            min="10" max="200"
          />
        </div>
        <div>
          <label className="ev-label">Efficiency (km/kWh)</label>
          <input
            type="number"
            className="ev-input"
            value={form.efficiency}
            onChange={e => setForm(f => ({ ...f, efficiency: e.target.value }))}
            min="1" max="20" step="0.1"
          />
        </div>
      </div>

      {/* Current Battery */}
      <div>
        <label className="ev-label">Current Battery — {form.currentBattery}%</label>
        <input
          type="range"
          className="w-full accent-ev-green cursor-pointer"
          value={form.currentBattery}
          onChange={e => setForm(f => ({ ...f, currentBattery: e.target.value }))}
          min="5" max="100" step="5"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1 font-mono">
          <span>5%</span>
          <span className="text-ev-green">{((form.batteryCapacity * form.currentBattery) / 100).toFixed(1)} kWh available</span>
          <span>100%</span>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || !startLocation || !destination}
        className="ev-btn-primary w-full flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-ev-dark border-t-transparent rounded-full animate-spin" />
            Calculating...
          </>
        ) : (
          <>
            ⚡ Plan Route
          </>
        )}
      </button>
    </div>
  );
}
