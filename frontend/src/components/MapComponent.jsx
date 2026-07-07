import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icons
const createIcon = (color, emoji) => L.divIcon({
  className: '',
  html: `<div style="
    background: ${color};
    border: 3px solid white;
    border-radius: 50% 50% 50% 0;
    width: 36px; height: 36px;
    transform: rotate(-45deg);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
  ">
    <span style="transform: rotate(45deg); font-size: 16px;">${emoji}</span>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
});

const startIcon = createIcon('#00C896', '🚗');
const endIcon = createIcon('#00E5FF', '🏁');
const stationIcon = createIcon('#FFB800', '⚡');

function FitBounds({ coordinates }) {
  const map = useMap();
  useEffect(() => {
    if (coordinates && coordinates.length >= 2) {
      const bounds = L.latLngBounds(coordinates.map(c => [c.lat, c.lon]));
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [coordinates, map]);
  return null;
}

const statusColors = { available: '#00C896', occupied: '#FFB800', offline: '#FF4444' };

export default function MapComponent({ route, stations = [], center = [20.5937, 78.9629], zoom = 5 }) {
  const routeCoords = route?.routeCoordinates?.map(c => [c.lat, c.lon]) || [];

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden border border-ev-border">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Route polyline */}
        {routeCoords.length > 1 && (
          <>
            <Polyline
              positions={routeCoords}
              pathOptions={{ color: '#00C896', weight: 5, opacity: 0.9, dashArray: null }}
            />
            <Polyline
              positions={routeCoords}
              pathOptions={{ color: '#00E5FF', weight: 2, opacity: 0.4 }}
            />
            <FitBounds coordinates={route.routeCoordinates} />
          </>
        )}

        {/* Start marker */}
        {route?.startLocation && (
          <Marker
            position={[route.startLocation.lat, route.startLocation.lon]}
            icon={startIcon}
          >
            <Popup>
              <div className="font-body">
                <p className="font-bold text-ev-green mb-1">Start</p>
                <p className="text-sm">{route.startLocation.name}</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Destination marker */}
        {route?.destination && (
          <Marker
            position={[route.destination.lat, route.destination.lon]}
            icon={endIcon}
          >
            <Popup>
              <div className="font-body">
                <p className="font-bold text-ev-accent mb-1">Destination</p>
                <p className="text-sm">{route.destination.name}</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Charging station markers */}
        {stations.map((station, i) => (
          <Marker
            key={station._id || i}
            position={[station.latitude || station.lat, station.longitude || station.lon]}
            icon={stationIcon}
          >
            <Popup>
              <div className="font-body min-w-[200px]">
                <p className="font-bold text-yellow-400 mb-2">{station.stationName}</p>
                <div className="space-y-1 text-sm text-slate-300">
                  <p>⚡ {station.powerOutput} kW · {station.chargerType}</p>
                  {station.address && <p>📍 {station.address}</p>}
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: statusColors[station.availability] }}
                    />
                    <span className="capitalize text-xs">{station.availability}</span>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Charging stop markers from route */}
        {route?.chargingStops?.map((stop, i) => (
          <Marker
            key={i}
            position={[stop.lat, stop.lon]}
            icon={stationIcon}
          >
            <Popup>
              <div className="font-body">
                <p className="font-bold text-yellow-400 mb-1">Charging Stop</p>
                <p className="text-sm">{stop.stationName}</p>
                <p className="text-xs text-slate-400 mt-1">{stop.powerOutput} kW · {stop.chargerType}</p>
              </div>
            </Popup>
          </Marker>
        ))}
        
      </MapContainer>
    </div>
  );
}
