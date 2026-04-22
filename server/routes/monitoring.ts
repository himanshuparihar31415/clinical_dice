import { Router } from 'express';
import { readDb, writeDb } from '../db.js';

const router = Router();
const KEY = 'monitoring_visits';

router.get('/', (_, res) => {
  res.json(readDb(KEY));
});

router.post('/', (req, res) => {
  const items = readDb<any>(KEY);
  items.unshift(req.body);
  writeDb(KEY, items);
  res.status(201).json(req.body);
});

router.put('/:id', (req, res) => {
  const items = readDb<any>(KEY);
  const idx = items.findIndex((s: any) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  items[idx] = { ...items[idx], ...req.body };
  writeDb(KEY, items);
  res.json(items[idx]);
});

export default router;
