

const express = require('express');
const ADMIN_PASSWORD = "NajlepszaWłoskaKuchnia";
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'reservations.json');

// middleware
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// admin panel
app.get('/admin', (req, res) => {
  res.sendFile(__dirname + '/public/admin.html');
});

// 🔹 root (NAPRAWIA "Cannot GET /")
app.get('/', (req, res) => {
  res.send('API działa poprawnie 🚀');
});

// 🔹 load data
function loadReservations() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error(err);
    return [];
  }
}

// 🔹 save data
function saveReservations(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET all
app.get('/api/reservations', (req, res) => {
  const reservations = loadReservations();
  res.json(reservations);
});

// POST create
app.post('/api/reservations', (req, res) => {
  const { name, date, time, guests, email, phone } = req.body;

  if (!name || !date || !time || !guests) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  if (typeof guests !== 'number' || guests < 1 || guests > 20) {
    return res.status(400).json({ error: 'Guests must be 1-20' });
  }

  const reservations = loadReservations();

  const takenSeats = reservations
    .filter(r => r.date === date && r.time === time)
    .reduce((sum, r) => sum + r.guests, 0);

  if (takenSeats + guests > 20) {
    return res.status(409).json({ error: 'No seats available' });
  }

  const newReservation = {
    id: crypto.randomUUID(),
    name,
    date,
    time,
    guests,
    email,
    phone
  };

  reservations.push(newReservation);
  saveReservations(reservations);

  res.status(201).json(newReservation);
});

// DELETE
app.delete('/api/reservations/:id', (req, res) => {
  const id = req.params.id;

  let reservations = loadReservations();

  const filtered = reservations.filter(r => r.id !== id);

  if (filtered.length === reservations.length) {
    return res.status(404).json({ error: 'Not found' });
  }

  saveReservations(filtered);

  res.json({ message: 'Deleted' });
});

app.post('/api/login', (req, res) => {
  const { password } = req.body;

  if (password === ADMIN_PASSWORD) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Złe hasło' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
}); 