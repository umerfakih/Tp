const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'wishes.json');

const corsOptions = {
  origin: '*',
  methods: ['POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'ngrok-skip-browser-warning'],
};

app.use(cors(corsOptions));
app.use(express.json());

// Explicitly handle CORS preflight for /wish
app.options('/wish', cors(corsOptions), (req, res) => {
  res.sendStatus(204);
});

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

app.post('/wish', (req, res) => {
  const { giftId, giftLabel, customWish } = req.body || {};

  if (!giftId && !customWish) {
    return res.status(400).json({ ok: false, error: 'Nothing to save' });
  }

  ensureDataDir();

  let existing = [];
  if (fs.existsSync(DATA_FILE)) {
    try {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      existing = JSON.parse(raw || '[]');
    } catch {
      existing = [];
    }
  }

  const entry = {
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    giftId: giftId || null,
    giftLabel: giftLabel || null,
    customWish: customWish || null,
  };

  existing.push(entry);
  fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2), 'utf8');

  return res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Sana wish server listening on http://localhost:${PORT}`);
});

