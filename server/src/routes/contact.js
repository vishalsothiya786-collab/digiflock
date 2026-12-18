import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Contact from '../models/Contact.js';
import { isDBConnected } from '../db.js';

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many messages from this connection. Please try again in a few minutes.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function validate(body = {}) {
  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 40),
    industry: clean(body.industry, 80),
    message: clean(body.message, 4000),
    source: clean(body.source, 80) || 'website',
  };
  const errors = {};
  if (data.name.length < 2) errors.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone && !/^[0-9+()\-\s]{6,40}$/.test(data.phone)) errors.phone = 'Phone can only contain digits, spaces, + ( ) -';
  if (data.message.length < 10) errors.message = 'A few more words please — at least 10 characters.';
  return { data, errors };
}

async function saveToFile(record) {
  const file = path.resolve(__dirname, '../../', process.env.FALLBACK_FILE || './data/contacts.jsonl');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.appendFile(file, JSON.stringify({ ...record, createdAt: new Date().toISOString() }) + '\n', 'utf8');
}

router.post('/', limiter, async (req, res) => {
  // Honeypot: real people never fill this hidden field. Pretend success to bots.
  if (req.body?.website) return res.status(201).json({ ok: true, stored: 'ignored' });

  const { data, errors } = validate(req.body);
  if (Object.keys(errors).length) return res.status(422).json({ ok: false, errors });

  const record = { ...data, ip: req.ip || '' };
  try {
    if (isDBConnected()) {
      await Contact.create(record);
      return res.status(201).json({ ok: true, stored: 'mongodb' });
    }
    await saveToFile(record);
    return res.status(201).json({ ok: true, stored: 'file' });
  } catch (err) {
    console.error('[contact] save failed:', err.message);
    return res.status(500).json({ ok: false, error: 'We could not save your message. Please try again or email us directly.' });
  }
});

export default router;
