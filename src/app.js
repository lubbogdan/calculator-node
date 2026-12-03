import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculate } from './calculator.js';

const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

// Застосунок створюється окремо від запуску сервера,
// щоб тести могли викликати його без відкриття порту.
export const app = express();

app.use(express.static(publicDir));

// GET /api/calc?op=add&a=2&b=3  ->  {"op":"add","a":2,"b":3,"result":5}
app.get('/api/calc', (req, res) => {
  const { op, a, b } = req.query;

  if (op === undefined || a === undefined || b === undefined) {
    return res.status(400).json({ error: 'Потрібні параметри  op, a, b' });
  }

  const x = Number(a);
  const y = Number(b);
  if (a.trim() === '' || b.trim() === '' || Number.isNaN(x) || Number.isNaN(y)) {
    return res.status(400).json({ error: 'Параметри a і b мають бути числами' });
  }

  try {
    const result = calculate(op, x, y);
    return res.json({ op, a: x, b: y, result });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'UP' });
});
