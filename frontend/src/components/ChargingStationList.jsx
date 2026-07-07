const statusConfig = {
  available: { label: 'Available', color: 'text-ev-green', bg: 'bg-ev-green/10', dot: 'status-available' },
  occupied: { label: 'Occupied', color: 'text-ev-warn', bg: 'bg-ev-warn/10', dot: 'status-occupied' },
  offline: { label: 'Offline', color: 'text-ev-danger', bg: 'bg-ev-danger/10', dot: 'status-offline' },
};

const chargerColors = {
  'Tesla Supercharger': 'text-red-400',
  'CCS': 'text-blue-400',
  'CHAdeMO': 'text-purple-400',
  'Type 2': 'text-cyan-400',
  'Type 1': 'text-orange-400',
  'GB/T': 'text-yellow-400',
};

export default function ChargingStationList({ stations = [], onSelect, compact = false }) {
  if (stations.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500">
        <p className="text-4xl mb-2">⚡</p>
        <p className="font-display text-sm">No stations found</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {stations.map((station, i) => {
        const status = statusConfig[station.availability] || statusConfig.offline;
        const chargerColor = chargerColors[station.chargerType] || 'text-slate-300';

        return (
          <div
            key={station._id || i}
            className={`p-4 rounded-xl border border-ev-border bg-ev-dark hover:border-ev-green/50 transition-all duration-200 cursor-pointer group ${compact ? 'py-3' : ''}`}
            onClick={() => onSelect?.(station)}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-white text-sm truncate group-hover:text-ev-green transition-colors">
                  {station.stationName}
                </p>
                {!compact && station.address && (
                  <p className="text-slate-500 text-xs mt-0.5 truncate">📍 {station.address}</p>
                )}
                <div className="flex items-center gap-3 mt-2">
                  <span className={`text-xs font-mono ${chargerColor}`}>{station.chargerType}</span>
                  <span className="text-slate-500 text-xs">·</span>
                  <span className="text-ev-green text-xs font-mono font-bold">{station.powerOutput} kW</span>
                  {!compact && (
                    <>
                      <span className="text-slate-500 text-xs">·</span>
                      <span className="text-slate-400 text-xs">{station.numberOfConnectors} ports</span>
                    </>
                  )}
                </div>
              </div>
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-display ${status.bg} ${status.color}`}>
                <span className={`status-dot ${status.dot}`} />
                {status.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
