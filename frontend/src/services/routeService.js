import api from './api';

export const routeService = {
  calculate: (data) => api.post('/routes/calculate', data),
  getHistory: () => api.get('/routes/history'),
  getById: (id) => api.get(`/routes/${id}`),
  delete: (id) => api.delete(`/routes/${id}`),
};

export const stationService = {
  getNearby: (lat, lon, radius = 50) => api.get(`/stations/nearby?lat=${lat}&lon=${lon}&radius=${radius}`),
  getAlongRoute: (startLat, startLon, endLat, endLon) =>
    api.get(`/stations/route?startLat=${startLat}&startLon=${startLon}&endLat=${endLat}&endLon=${endLon}`),
  getAll: (params = {}) => api.get('/stations', { params }),
  add: (data) => api.post('/stations/add', data),
  update: (id, data) => api.put(`/stations/update/${id}`, data),
  delete: (id) => api.delete(`/stations/delete/${id}`),
};

// Geocode using Nominatim (OpenStreetMap)
export const geocodeLocation = async (query) => {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5`,
    { headers: { 'Accept-Language': 'en' } }
  );
  const data = await res.json();
  return data.map(item => ({
    name: item.display_name,
    lat: parseFloat(item.lat),
    lon: parseFloat(item.lon)
  }));
};
