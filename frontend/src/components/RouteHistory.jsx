import { useState } from 'react';

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
};

export default function RouteHistory({ routes = [], onSelect, onDelete }) {
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!confirm('Delete this route?')) return;
    setDeleting(id);
    await onDelete?.(id);
    setDeleting(null);
  };

  if (routes.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p className="text-5xl mb-3">🗺️</p>
        <p className="font-display font-semibold text-lg text-slate-400">No routes yet</p>
        <p className="text-sm mt-1">Plan your first EV route to see history here</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {routes.map((route) => (
        <div
          key={route._id}
          className="ev-card hover:neon-border cursor-pointer transition-all duration-200 group"
          onClick={() => onSelect?.(route)}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              {/* Route path */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-ev-green text-sm">◉</span>
                <p className="text-white font-display font-medium text-sm truncate">
                  {route.startLocation?.name}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-ev-accent text-sm ml-0.5">↓</span>
                <p className="text-slate-400 text-sm truncate">{route.destination?.name}</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <span className="text-xs font-mono text-ev-green bg-ev-green/10 px-2 py-0.5 rounded-md">
                  {route.distance} km
                </span>
                <span className="text-xs font-mono text-slate-400">
                  ⚡ {route.batteryRequired} kWh
                </span>
                {route.chargingRequired && (
                  <span className="text-xs text-ev-warn">
                    ⚠ {route.chargingStops?.length || 0} stop{route.chargingStops?.length !== 1 ? 's' : ''}
                  </span>
                )}
                {!route.chargingRequired && (
                  <span className="text-xs text-ev-green">✓ No charging</span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <p className="text-slate-500 text-xs">{formatDate(route.createdAt)}</p>
              <button
                onClick={(e) => handleDelete(e, route._id)}
                disabled={deleting === route._id}
                className="opacity-0 group-hover:opacity-100 text-xs text-ev-danger hover:bg-ev-danger/10 px-2 py-1 rounded transition-all"
              >
                {deleting === route._id ? '...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
