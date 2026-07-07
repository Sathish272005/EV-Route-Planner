import { useState, useEffect } from 'react';
import { routeService } from '../services/routeService';
import RouteHistory from '../components/RouteHistory';
import MapComponent from '../components/MapComponent';

export default function SavedRoutes() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const handleSelect = async (route) => {
    try {
      const { data } = await routeService.getById(route._id);
      if (data.success) setSelectedRoute(data.route);
    } catch {}
  };

  const handleDelete = async (id) => {
    try {
      await routeService.delete(id);
      setRoutes(prev => prev.filter(r => r._id !== id));
      if (selectedRoute?._id === id) setSelectedRoute(null);
    } catch {}
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display font-black text-3xl text-white">Saved Routes</h1>
        <p className="text-slate-400 mt-1">{routes.length} route{routes.length !== 1 ? 's' : ''} in history</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Route list */}
        <div className="xl:col-span-2">
          <div className="ev-card max-h-[70vh] overflow-y-auto">
            {loading ? (
              <div className="space-y-3">
                {[1,2,3,4].map(i => <div key={i} className="skeleton h-24 rounded-xl" />)}
              </div>
            ) : (
              <RouteHistory
                routes={routes}
                onSelect={handleSelect}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>

        {/* Detail + Map */}
        <div className="xl:col-span-3 space-y-4">
          {selectedRoute ? (
            <>
              {/* Route details */}
              <div className="ev-card">
                <h3 className="font-display font-bold text-white mb-3">Route Details</h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-ev-green">◉</span>
                  <span className="text-slate-300 text-sm">{selectedRoute.startLocation?.name}</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-ev-accent ml-0.5">↓</span>
                  <span className="text-slate-300 text-sm">{selectedRoute.destination?.name}</span>
                </div>
                <div className="grid grid-cols-4 gap-3 text-center">
                  {[
                    { label: 'Distance', value: `${selectedRoute.distance} km` },
                    { label: 'Battery', value: `${selectedRoute.batteryRequired} kWh` },
                    { label: 'Remaining', value: `${Math.max(0, selectedRoute.batteryRemaining).toFixed(1)} kWh` },
                    { label: 'Stops', value: selectedRoute.chargingStops?.length || 0 },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-ev-dark rounded-xl p-3">
                      <p className="text-slate-500 text-xs">{label}</p>
                      <p className="text-white font-display font-bold text-sm mt-1">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="text-slate-500 text-xs mt-3 font-mono">
                  Planned: {formatDate(selectedRoute.createdAt)}
                </p>
              </div>

              {/* Map */}
              <div className="h-80">
                <MapComponent route={selectedRoute} stations={[]} />
              </div>
            </>
          ) : (
            <div className="ev-card h-96 flex items-center justify-center text-center">
              <div>
                <p className="text-5xl mb-4">🗺️</p>
                <p className="font-display font-semibold text-slate-400 text-lg">Select a route</p>
                <p className="text-slate-500 text-sm mt-1">Click any route from the list to view details and map</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
