// src/server.ts  (mock API server - Node/Express)
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 4201);

app.use(express.json());
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// mock data
const trips = [
  {
    id: 'azores-1',
    title: 'Visit Azores',
    location: 'Azores, Portugal',
    priceFrom: 80,
    currency: 'EUR',
    images: ['/assets/images/azores-1.jpg']
  },
  {
    id: 'mallorca-1',
    title: 'Torre de Pareis, Mallorca',
    location: 'Mallorca, Spain',
    priceFrom: 420,
    currency: 'EUR',
    images: ['/assets/images/mallorca-1.jpg']
  }
];

const bookings: { code: string; booking: any; status: string }[] = [];
const subscribers: string[] = [];

app.get('/api/trips', (req, res) => {
  const q = ((req.query.q as string) || '').toLowerCase();
  if (!q) return res.json(trips);
  return res.json(trips.filter(t => t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q)));
});

app.get('/api/trips/:id', (req, res) => {
  const t = trips.find(x => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  res.json(t);
});

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  const code = 'TN' + Math.random().toString(36).slice(2, 10).toUpperCase();
  bookings.push({ code, booking, status: 'pending' });
  res.json({ reservationCode: code });
});

app.get('/api/bookings/:code/status', (req, res) => {
  const b = bookings.find(x => x.code === req.params.code);
  if (!b) return res.status(404).json({ status: 'not_found' });
  res.json({ status: b.status, booking: b.booking });
});

app.post('/api/subscribe', (req, res) => {
  const email = String(req.body?.email || '').toLowerCase();
  if (!email) return res.status(400).json({ success: false });
  if (!subscribers.includes(email)) subscribers.push(email);
  res.json({ success: true });
});

// serve built app if present
const dist = path.join(__dirname, '..', 'dist', 'tripnext', 'browser');
app.use(express.static(dist));
app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(PORT, () => {
  console.log(`Mock API running: http://localhost:${PORT}`);
});
