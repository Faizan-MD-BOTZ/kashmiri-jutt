// Panel slots alternate between the two Railway pairing servers (jutt-md + jutt-md-2).
// The backend must expose GET /code?number=<digits> and allow browser CORS.
export const SERVERS = [
  { id: 'server-1', name: 'Server 1', baseUrl: 'https://jutt-md-production-769eb42e.up.railway.app/' },
  { id: 'server-2', name: 'Server 2', baseUrl: 'https://jutt-md-2-production.up.railway.app/' },
  { id: 'server-3', name: 'Server 3', baseUrl: 'https://jutt-md-production-769eb42e.up.railway.app/' },
  { id: 'server-4', name: 'Server 4', baseUrl: 'https://jutt-md-2-production.up.railway.app/' },
  { id: 'server-5', name: 'Server 5', baseUrl: 'https://jutt-md-production-769eb42e.up.railway.app/' },
  { id: 'server-6', name: 'Server 6', baseUrl: 'https://jutt-md-2-production.up.railway.app/' },
  { id: 'server-7', name: 'Server 7', baseUrl: 'https://jutt-md-production-769eb42e.up.railway.app/' }
];
