import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(cors({ origin: true, credentials: true }));
app.use(morgan('dev'));

// --- Stores en mémoire (pour la démo) ---
const users = new Map();   // users enregistrés
const presences = [];      // logs de présences
const TOKEN = 'dev_token';

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.json({ ok: true, ts: Date.now() });
});

// --- Auth: login (démo) ---
app.post('/api/auth/login', (req, res) => {
  const { id_number_or_email, password } = req.body ?? {};
  if (!id_number_or_email || !password) {
    return res.status(400).json({ error: 'missing credentials' });
  }

  const id = 'u_' + Math.random().toString(36).slice(2);
  const user = {
    id,
    email: String(id_number_or_email),
    role: 'student',
    name: 'Demo User',
  };

  users.set(id, user);
  res.json({ user, token: TOKEN });
});

// --- Auth: register étudiant (démo) ---
app.post('/api/auth/register', (req, res) => {
  const { id_number, email, password, name } = req.body ?? {};
  if (!id_number || !email || !password) {
    return res.status(400).json({ error: 'Champs requis manquants' });
  }

  const id = 'u_' + Math.random().toString(36).slice(2);
  const user = {
    id,
    id_number,
    email,
    name: name || 'Étudiant',
    role: 'student',
  };

  users.set(id, user);
  res.json({ user, token: TOKEN });
});

// --- QR: validation (démo, toujours OK) ---
app.post('/api/qr/validate', (req, res) => {
  const { token } = req.body ?? {};
  if (!token) {
    return res.status(400).json({ valid: false, message: 'token requis' 
});
  }
  return res.json({
    valid: true,
    session_id: 'mock_session_123',
    message: 'QR validé (démo)',
  });
});

// --- Face: vérification (démo, toujours OK) ---
app.post('/api/face/verify', (req, res) => {
  const { image_b64 } = req.body ?? {};
  if (!image_b64) {
    return res.status(400).json({
      verified: false,
      score: 0,
      message: 'image_b64 manquant',
    });
  }

  return res.json({
    verified: true,
    score: 0.9,
    message: 'Face OK (démo)',
  });
});

// --- Présence: entrée ---
app.post('/api/presence/enter', (req, res) => {
  const { session_id, user_id } = req.body ?? {};
  if (!session_id || !user_id) {
    return res.status(400).json({
      success: false,
      message: 'session_id et user_id requis',
    });
  }

  presences.push({
    type: 'IN',
    session_id,
    user_id,
    at: new Date().toISOString(),
  });

  return res.json({ success: true, message: 'Présence marquée (IN)' });
});

// --- Présence: sortie ---
app.post('/api/presence/exit', (req, res) => {
  const { session_id, user_id } = req.body ?? {};
  if (!session_id || !user_id) {
    return res.status(400).json({
      success: false,
      message: 'session_id et user_id requis',
    });
  }

  presences.push({
    type: 'OUT',
    session_id,
    user_id,
    at: new Date().toISOString(),
  });

  return res.json({ success: true, message: 'Sortie enregistrée (OUT)' });
});

// --- Lancement serveur ---
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});

