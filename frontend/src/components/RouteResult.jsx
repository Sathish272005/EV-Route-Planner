export default function RouteResult({ route }) {
  if (!route) return null;

  const batteryPercent = Math.max(0, Math.min(100,
    (route.batteryRemaining / route.batteryCapacity) * 100
  ));

  const batteryColor = batteryPercent > 30
    ? '#00C896'
    : batteryPercent > 10
    ? '#FFB800'
    : '#FF4444';

  const formatDuration = (mins) => {
    if (!mins) return 'N/A';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="ev-card p-4">
          <p className="ev-label text-xs">Distance</p>
          <p className="text-2xl font-display font-bold text-white">{route.distance} <span className="text-sm text-slate-400">km</span></p>
        </div>
        <div className="ev-card p-4">
          <p className="ev-label text-xs">Duration</p>
          <p className="text-2xl font-display font-bold text-white">{formatDuration(route.duration)}</p>
        </div>
        <div className="ev-card p-4">
          <p className="ev-label text-xs">Battery Needed</p>
          <p className="text-2xl font-display font-bold text-white">{route.batteryRequired} <span className="text-sm text-slate-400">kWh</span></p>
        </div>
        <div className="ev-card p-4">
          <p className="ev-label text-xs">Battery Stops</p>
          <p className="text-2xl font-display font-bold" style={{ color: route.chargingRequired ? '#FFB800' : '#00C896' }}>
            {route.chargingStops?.length || 0}
          </p>
        </div>
      </div>

      {/* Battery gauge */}
      <div className="ev-card">
        <div className="flex justify-between items-center mb-3">
          <p className="font-display font-semibold text-white">Battery After Trip</p>
          <p className="font-mono text-sm" style={{ color: batteryColor }}>
            {batteryPercent.toFixed(0)}% · {Math.max(0, route.batteryRemaining).toFixed(1)} kWh
          </p>
        </div>
        <div className="h-4 bg-ev-dark rounded-full overflow-hidden border border-ev-border">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${batteryPercent}%`, background: batteryColor, boxShadow: `0 0 10px ${batteryColor}` }}
          />
        </div>
        {route.chargingRequired && (
          <div className="mt-3 flex items-center gap-2 text-ev-warn text-sm bg-ev-warn/10 rounded-lg px-3 py-2">
            <span>⚠</span>
            <span className="font-display">Charging required — battery insufficient for full trip</span>
          </div>
        )}
        {!route.chargingRequired && (
          <div className="mt-3 flex items-center gap-2 text-ev-green text-sm bg-ev-green/10 rounded-lg px-3 py-2">
            <span>✓</span>
            <span className="font-display">Battery sufficient — no charging needed</span>
          </div>
        )}
      </div>

      {/* Charging stops */}
      {route.chargingStops?.length > 0 && (
        <div className="ev-card">
          <p className="font-display font-semibold text-white mb-3">Suggested Charging Stops</p>
          <div className="space-y-2">
            {route.chargingStops.map((stop, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-ev-dark rounded-xl border border-ev-warn/20">
                <div className="w-8 h-8 bg-ev-warn/20 rounded-lg flex items-center justify-center text-ev-warn font-bold text-sm">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-display font-medium truncate">{stop.stationName}</p>
                  <p className="text-slate-400 text-xs font-mono">{stop.chargerType} · {stop.powerOutput} kW</p>
                </div>
                <span className="text-ev-warn text-sm">⚡</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
