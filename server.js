const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'reservations.json');

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// Serve admin page
app.get('/admin', (req, res) => {
  res.sendFile(__dirname + '/public/admin.html');
});

// 🔹 helpers
function loadReservations() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading file:', err);
    return [];
  }
}

function saveReservations(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET all
app.get('/api/reservations', (req, res) => {
  try {
    const reservations = loadReservations();
    res.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST create
app.post('/api/reservations', (req, res) => {
  try {
    const { name, date, time, guests, email, phone } = req.body;

    if (!name || !date || !time || !guests) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (typeof guests !== 'number' || guests < 1 || guests > 20) {
      return res.status(400).json({ error: 'Guests must be 1-20' });
    }

    const reservations = loadReservations();

    const existingReservations = reservations.filter(
      r => r.date === date && r.time === time
    );

    const totalGuests = existingReservations.reduce(
      (sum, r) => sum + r.guests,
      0
    );

    if (totalGuests + guests > 20) {
      return res.status(409).json({
        error: 'Not enough seats available for this time slot'
      });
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
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE
app.delete('/api/reservations/:id', (req, res) => {
  try {
    const id = req.params.id;

    let reservations = loadReservations();

    const newList = reservations.filter(r => r.id !== id);

    if (newList.length === reservations.length) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    saveReservations(newList);

    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error('Error deleting reservation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});