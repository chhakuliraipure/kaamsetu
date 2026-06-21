import express from 'express';
import { v4 as uuid } from 'uuid';
import { readDB, writeDB } from '../db.js';
import { auth } from '../middleware.js';

const router = express.Router();

router.get('/wallet', auth, (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  const payments = db.payments.filter(p => p.userId === req.user.id || true).slice(-20).reverse();
  res.json({ balance: user?.wallet || 0, payments });
});

router.post('/escrow', auth, (req, res) => {
  const db = readDB();
  const payment = { id: uuid(), jobId: req.body.jobId, amount: Number(req.body.amount || 0), status: 'held_in_escrow', createdAt: new Date().toISOString() };
  db.payments.push(payment);
  writeDB(db);
  res.status(201).json(payment);
});

router.post('/:paymentId/release', auth, (req, res) => {
  const db = readDB();
  const payment = db.payments.find(p => p.id === req.params.paymentId);
  if (!payment) return res.status(404).json({ message: 'Payment not found' });
  payment.status = 'released';
  payment.releasedAt = new Date().toISOString();
  writeDB(db);
  res.json(payment);
});

export default router;
