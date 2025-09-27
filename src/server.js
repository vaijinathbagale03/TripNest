// src/server.js - simple express mock API server (node)
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 4201;

app.use(bodyParser.json());
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// in-memory stores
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

const bookings = [];
const subscribers = [];

app.get('/api/trips', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (!q) {
    return res.json(trips);
  }
  const filtered = trips.filter(t => t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q));
  res.json(filtered);
});

app.get('/api/trips/:id', (req, res) => {
  const t = trips.find(x => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  res.json(t);
});

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  const code = 'TN' + Math.random().toString(36).substr(2, 8).toUpperCase();
  bookings.push({ code, booking, status: 'pending' });
  res.json({ reservationCode: code });
});

app.get('/api/bookings/:code/status', (req, res) => {
  const b = bookings.find(x => x.code === req.params.code);
  if (!b) return res.status(404).json({ status: 'not_found' });
  res.json({ status: b.status, booking: b.booking });
});

app.post('/api/subscribe', (req, res) => {
  const email = (req.body.email || '').toLowerCase();
  if (!email) return res.status(400).json({ success: false });
  if (!subscribers.includes(email)) subscribers.push(email);
  res.json({ success: true });
});

// fallback to serve Angular build if exists
const distPath = path.join(__dirname, '..', 'dist', 'tripnext');
if (require('fs').existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => res.sendFile(path.join(distPath, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`Mock API server listening on http://localhost:${PORT}`);
});
