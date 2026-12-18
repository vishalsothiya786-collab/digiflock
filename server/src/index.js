import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB, isDBConnected } from './db.js';
import contactRoutes from './routes/contact.js';

const app = express();
const PORT = process.env.PORT || 5000;
const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim());

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: origins, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'digiflock-api', db: isDBConnected() ? 'connected' : 'unavailable (file fallback active)' });
});
app.use('/api/contact', contactRoutes);

app.use('/api', (_req, res) => res.status(404).json({ ok: false, error: 'Not found' }));
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ ok: false, error: 'Invalid JSON' });
  console.error(err);
  res.status(500).json({ ok: false, error: 'Server error' });
});

// Start listening immediately; DB connects in the background so the API is never blocked by it.
app.listen(PORT, () => console.log(`[api] listening on http://localhost:${PORT}`));
connectDB(process.env.MONGODB_URI);
