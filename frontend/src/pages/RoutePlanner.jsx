import { useState, useEffect } from 'react';
import { routeService, stationService } from '../services/routeService';
import RouteForm from '../components/RouteForm';
import RouteResult from '../components/RouteResult';
import MapComponent from '../components/MapComponent';
import ChargingStationList from '../components/ChargingStationList';

export default function RoutePlanner() {
  const [route, setRoute] = useState(null);
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('result');

  const handleCalculate = async (formData) => {
    setError('');
    setLoading(true);
    try {
      const { data } = await routeService.calculate(formData);
      if (data.success) {
        setRoute(data.route);
        // Load nearby stations
        loadStations(formData.startLocation, formData.destination);
        setActiveTab('result');
      } else {
        setError(data.message || 'Failed to calculate route');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to calculate route');
    } finally {
      setLoading(false);
    }
  };

  const loadStations = async (start, dest) => {
    try {
      const { data } = await stationService.getAlongRoute(start.lat, start.lon, dest.lat, dest.lon);
      if (data.success) setStations(data.stations);
    } catch {}
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display font-black text-3xl text-white">Route Planner</h1>
        <p className="text-slate-400 mt-1">Plan your EV trip with battery analysis and charging stops</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
        {/* Left panel */}
        <div className="xl:col-span-2 flex flex-col gap-4 overflow-y-auto">
          {/* Form */}
          <div className="ev-card">
            <h2 className="font-display font-bold text-white mb-5 flex items-center gap-2">
              <span className="text-ev-green">◎</span> Trip Details
            </h2>
            <RouteForm onCalculate={handleCalculate} loading={loading} />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-ev-danger/10 border border-ev-danger/30 rounded-xl px-4 py-3 text-ev-danger text-sm font-display">
              ⚠ {error}
            </div>
          )}

          {/* Results tabs */}
          {route && (
            <div className="ev-card flex-1">
              <div className="flex gap-1 mb-5 bg-ev-dark rounded-xl p-1">
                {['result', 'stations'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 rounded-lg text-sm font-display font-medium transition-all ${
                      activeTab === tab
                        ? 'bg-ev-green text-ev-dark'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab === 'result' ? '⚡ Analysis' : `🔌 Stations (${stations.length})`}
                  </button>
                ))}
              </div>

              {activeTab === 'result' && <RouteResult route={route} />}
              {activeTab === 'stations' && (
                <ChargingStationList
                  stations={stations}
                  onSelect={() => {}}
                />
              )}
            </div>
          )}
        </div>

        {/* Map */}
        <div className="xl:col-span-3 min-h-[400px]">
          <MapComponent
            route={route}
            stations={stations}
            center={route ? [route.startLocation.lat, route.startLocation.lon] : [20.5937, 78.9629]}
            zoom={route ? 8 : 5}
          />
        </div>
      </div>
    </div>
  );
}
